import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import type { Place } from "../types";
import type {
  MapboxMap,
  MapboxMarker,
  MapboxPin,
  MapCoordinates,
} from "../services/mapboxMap";
import { useTripPlaces } from "./TripPlaces";
import { useApp } from "./AppContext";
import { MapsLink, PlaceName } from "./UI";
import { mapMarkerKind, mapMarkerSvg } from "../lib/mapMarkers";
import { MapMarkerIcon } from "./MapMarkerIcon";
import {
  mapFilters,
  matchesMapFilters,
  toggleMapFilter,
  type MapFilterSelection,
} from "../lib/mapFilters";
export type PlaceMapExplorer = {
  selectedId?: string;
  focusRequest?: { id: string };
  onSelect: (id: string) => void;
  onCluster: (ids: string[]) => void;
  markerFor: (id: string) => { glyph: string; color: string };
};

type MapStatus = "loading" | "ready" | "fallback";

const token = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN?.trim();
const markerNames = {
  en: { food: "Food", stay: "Stay", stop: "Stop", airport: "Airport" },
  zh: { food: "美食", stay: "住宿", stop: "地点", airport: "机场" },
};

export function PlaceMap({
  places: providedPlaces,
  numbered = true,
  filters,
  onFiltersChange,
  showFilters = true,
  explorer,
}: {
  places: Place[];
  numbered?: boolean;
  filters?: MapFilterSelection;
  onFiltersChange?: (filters: MapFilterSelection) => void;
  showFilters?: boolean;
  explorer?: PlaceMapExplorer;
}) {
  const { lang, t } = useApp();
  const { places: sessionPlaces } = useTripPlaces();
  const places = useMemo(
    () => providedPlaces.map((place) => sessionPlaces[place.id] ?? place),
    [providedPlaces, sessionPlaces],
  );
  const [localFilters, setLocalFilters] = useState<MapFilterSelection>([]);
  const activeFilters = filters ?? localFilters;
  const visiblePlaces = useMemo(
    () => places.filter((place) => matchesMapFilters(place, activeFilters)),
    [places, activeFilters],
  );
  const [selected, setSelected] = useState<string>();
  const clustered = !!explorer;
  const { selectedId, focusRequest, onSelect, onCluster, markerFor } =
    explorer ?? {};
  const [online, setOnline] = useState(navigator.onLine);
  const [mapStatus, setMapStatus] = useState<MapStatus>("loading");
  const status = online && token ? mapStatus : "fallback";
  const ref = useRef<HTMLDivElement>(null);
  const [initialized, setInitialized] = useState(0);
  const activeExplorerId = useRef<string | undefined>(undefined);
  const mapRef = useRef<MapboxMap | null>(null);
  const langRef = useRef(lang);
  const pointsRef = useRef<MapCoordinates[]>([]);
  const viewportKeyRef = useRef<string | undefined>(undefined);
  const markersRef = useRef(
    new Map<
      string,
      {
        marker: MapboxMarker;
        content: HTMLDivElement;
        pin: MapboxPin;
        number: number | undefined;
      }
    >(),
  );

  useEffect(() => {
    const connected = () => {
      setMapStatus("loading");
      setOnline(true);
    };
    const disconnected = () => setOnline(false);
    window.addEventListener("online", connected);
    window.addEventListener("offline", disconnected);
    return () => {
      window.removeEventListener("online", connected);
      window.removeEventListener("offline", disconnected);
    };
  }, []);

  // Keep the existing map and viewport when only the app language changes.
  useEffect(() => {
    langRef.current = lang;
    if (status === "ready") mapRef.current?.setLanguage(lang);
  }, [lang, status]);

  // Initialize the map once per online session and update its pins separately.
  useEffect(() => {
    const root = ref.current;
    if (!root || !online || !token) return;
    let disposed = false;
    let resize: ResizeObserver | undefined;
    const markers = markersRef.current;
    const timer = window.setTimeout(fail, 20000);

    function cleanup() {
      if (disposed) return;
      disposed = true;
      window.clearTimeout(timer);
      resize?.disconnect();
      for (const { marker } of markers.values()) marker.remove();
      markers.clear();
      mapRef.current?.remove();
      mapRef.current = null;
      pointsRef.current = [];
      viewportKeyRef.current = undefined;
    }

    function fail() {
      if (disposed) return;
      setMapStatus("fallback");
      cleanup();
    }

    import("../services/mapboxMap")
      .then(({ createMapboxMap }) => {
        if (disposed) return;
        const map = createMapboxMap(root, {
          token,
          lang: langRef.current,
          onReady: () => {
            if (disposed) return;
            window.clearTimeout(timer);
            setMapStatus("ready");
          },
          onError: fail,
          initialCenter: clustered ? { lat: 35.68, lng: 139.72 } : undefined,
        });
        if (disposed) {
          map.remove();
          return;
        }
        mapRef.current = map;
        let width = root.clientWidth;
        let height = root.clientHeight;
        resize = new ResizeObserver(() => {
          if (root.clientWidth === width && root.clientHeight === height)
            return;
          width = root.clientWidth;
          height = root.clientHeight;
          if (width && height) map.resize(pointsRef.current);
        });
        resize.observe(root);
        setInitialized((version) => version + 1);
      })
      .catch(fail);
    return cleanup;
  }, [online, clustered]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || clustered) return;
    const order = new Map(places.map((place, i) => [place.id, i + 1]));
    const remaining = new Set(markersRef.current.keys());
    const points: MapCoordinates[] = [];
    const viewport: string[] = [];
    for (const place of visiblePlaces) {
      const coordinates = place.coordinates;
      if (!coordinates) continue;
      remaining.delete(place.id);
      points.push(coordinates);
      viewport.push(`${place.id}:${coordinates.lat},${coordinates.lng}`);
      const kind = mapMarkerKind(place.category);
      const number = numbered ? order.get(place.id) : undefined;
      const name = lang === "en" ? place.nameEn : place.nameZh;
      const title = `${markerNames[lang][kind]}${number ? ` ${number}` : ""}: ${name}`;
      const pin = { coordinates, kind, title };
      const entry = markersRef.current.get(place.id);
      if (!entry) {
        const content = document.createElement("div");
        content.className = `place-marker marker-${kind}`;
        content.innerHTML = mapMarkerSvg(kind, number);
        const marker = map.addMarker(pin, content, () => setSelected(place.id));
        markersRef.current.set(place.id, { marker, content, pin, number });
        continue;
      }

      if (
        entry.pin.title !== title ||
        entry.pin.kind !== kind ||
        entry.pin.coordinates.lat !== coordinates.lat ||
        entry.pin.coordinates.lng !== coordinates.lng
      ) {
        entry.marker.update(pin);
      }
      if (entry.pin.kind !== kind || entry.number !== number) {
        entry.content.className = `place-marker marker-${kind}`;
        entry.content.innerHTML = mapMarkerSvg(kind, number);
      }
      entry.pin = pin;
      entry.number = number;
    }
    for (const id of remaining) {
      markersRef.current.get(id)?.marker.remove();
      markersRef.current.delete(id);
    }

    pointsRef.current = points;
    const viewportKey = viewport.sort().join("|");
    if (viewportKey !== viewportKeyRef.current) {
      map.showPoints(points);
      viewportKeyRef.current = viewportKey;
    }
  }, [initialized, places, lang, numbered, visiblePlaces, clustered]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !markerFor || !onSelect || !onCluster) return;
    const render = () => {
      const pins = visiblePlaces.flatMap((place) =>
        place.coordinates ? [{ place, coordinates: place.coordinates }] : [],
      );
      const groups: { x: number; y: number; pins: typeof pins }[] = [];
      for (const pin of pins) {
        const { x, y } = map.project(pin.coordinates);
        const group = groups.find(
          (entry) => Math.hypot(entry.x - x, entry.y - y) < 36,
        );
        if (group) group.pins.push(pin);
        else groups.push({ x, y, pins: [pin] });
      }
      const markers = markersRef.current;
      const remaining = new Set(markers.keys());
      for (const { pins: group } of groups) {
        const first = group[0];
        const ids = group.map(({ place }) => place.id);
        const cluster = group.length > 1;
        const id = cluster ? ids.join("|") : first.place.id;
        const coordinates = first.coordinates;
        const title = cluster
          ? t(
              `${group.length} places · show group`,
              `${group.length} 个地点 · 展开`,
            )
          : lang === "en"
            ? first.place.nameEn
            : first.place.nameZh;
        remaining.delete(id);
        const entry = markers.get(id);
        if (entry) {
          entry.content.dataset.placeIds = id;
          if (
            entry.pin.title !== title ||
            entry.pin.coordinates.lat !== coordinates.lat ||
            entry.pin.coordinates.lng !== coordinates.lng
          ) {
            entry.pin = { coordinates, kind: "stop", title };
            entry.marker.update(entry.pin);
          }
          continue;
        }
        const content = document.createElement("div");
        content.className = cluster
          ? "tokyo-marker tokyo-cluster"
          : "tokyo-marker";
        content.dataset.placeIds = id;
        if (cluster) {
          content.textContent = String(group.length);
        } else {
          const { glyph, color } = markerFor(id);
          content.textContent = glyph;
          content.style.setProperty("--poi-color", color);
        }
        const pin = { coordinates, kind: "stop" as const, title };
        const marker = map.addMarker(pin, content, () => {
          if (!cluster) onSelect(first.place.id);
          else {
            onCluster(ids);
            map.expandCluster(group.map((pin) => pin.coordinates));
          }
        });
        markers.set(id, { marker, content, pin, number: undefined });
      }
      for (const id of remaining) {
        markers.get(id)?.marker.remove();
        markers.delete(id);
      }
      highlight();
    };

    function highlight() {
      for (const [id, { content }] of markersRef.current)
        content.classList.toggle(
          "selected-map-marker",
          !!activeExplorerId.current &&
            id.split("|").includes(activeExplorerId.current),
        );
    }

    pointsRef.current = visiblePlaces.flatMap(
      (place) => place.coordinates ?? [],
    );
    const viewportKey = JSON.stringify(
      visiblePlaces.map(({ id, coordinates }) => [id, coordinates]),
    );
    if (viewportKey !== viewportKeyRef.current) {
      viewportKeyRef.current = viewportKey;
      map.showPoints(pointsRef.current);
    }
    render();
    return map.onMoveEnd(render);
  }, [initialized, visiblePlaces, lang, t, markerFor, onSelect, onCluster]);

  useEffect(() => {
    const activeId = clustered ? selectedId : selected;
    activeExplorerId.current = selectedId;
    for (const [id, { content }] of markersRef.current) {
      content.classList.toggle(
        "selected-map-marker",
        !!activeId && id.split("|").includes(activeId),
      );
    }
  }, [
    initialized,
    selected,
    selectedId,
    clustered,
    places,
    lang,
    numbered,
    visiblePlaces,
  ]);

  useEffect(() => {
    const coordinates = visiblePlaces.find(
      (place) => place.id === focusRequest?.id,
    )?.coordinates;
    if (coordinates) mapRef.current?.focusPoint(coordinates);
  }, [initialized, focusRequest, visiblePlaces]);
  const current = visiblePlaces.find((p) => p.id === selected);
  const googleMapsPlace = current ?? visiblePlaces[0];
  return (
    <section className="map-panel" aria-label={t("Places map", "地点地图")}>
      {showFilters && (
        <div
          className="chips map-filters"
          role="group"
          aria-label={t(
            "Filter by place type (select multiple)",
            "按地点类型筛选（可多选）",
          )}
        >
          {mapFilters.map((option) => {
            const active =
              option.id === "all"
                ? !activeFilters.length
                : activeFilters.includes(option.id);
            return (
              <button
                key={option.id}
                aria-pressed={active}
                className={active ? "active" : ""}
                onClick={() =>
                  (onFiltersChange ?? setLocalFilters)(
                    toggleMapFilter(activeFilters, option.id),
                  )
                }
              >
                {t(option.en, option.zh)}
              </button>
            );
          })}
        </div>
      )}
      <div className="map-stage">
        <div
          ref={ref}
          className="embedded-map"
          role="region"
          aria-label={t("Interactive places map", "互动地点地图")}
          hidden={status === "fallback"}
        />
        {status === "loading" && (
          <div className="map-loading" role="status">
            {t("Loading map…", "正在加载地图…")}
          </div>
        )}
      </div>
      {status === "fallback" && (
        <div className="map-fallback">
          <div className="map-pattern" aria-hidden="true" />
          <div className="map-fallback-title">
            <div className="map-icon">
              <MapPin size={22} />
            </div>
            <h3>{t("Your places, all together", "想去的地方，都在这里")}</h3>
            <p>
              {t(
                "Open a stop in Google Maps to explore and get directions.",
                "在谷歌地图中打开地点，查看地图与路线。",
              )}
            </p>
          </div>
          {!clustered && (
            <div className="map-stops">
              {visiblePlaces.map((p) => (
                <button
                  key={p.id}
                  className={selected === p.id ? "selected" : ""}
                  onClick={() => setSelected(p.id)}
                >
                  <MapMarkerIcon
                    kind={mapMarkerKind(p.category)}
                    number={
                      numbered
                        ? places.findIndex((place) => place.id === p.id) + 1
                        : undefined
                    }
                    className="map-list-marker"
                  />
                  {lang === "en" ? p.nameEn : p.nameZh}
                </button>
              ))}
            </div>
          )}
          {!visiblePlaces.length && (
            <p>
              {t("No places match these filters.", "当前筛选条件下没有地点。")}
            </p>
          )}
        </div>
      )}
      {!visiblePlaces.length && status !== "fallback" && (
        <p className="map-help">
          {t("No places match these filters.", "当前筛选条件下没有地点。")}
        </p>
      )}
      {current && !clustered && (
        <div className="map-place-card">
          <div>
            <span className="eyebrow">
              {t(
                current.category,
                {
                  attraction: "景点",
                  restaurant: "餐厅",
                  cafe: "咖啡与甜点",
                  shopping: "购物",
                  hotel: "住宿",
                  station: "车站",
                  transport: "交通",
                  airport: "机场",
                  photo: "摄影",
                }[current.category],
              )}
            </span>
            <PlaceName place={current} />
            <p>
              {current.notes?.[lang] ??
                t("Save this stop for your journey.", "为旅程收藏这个地点。")}
            </p>
          </div>
          <MapsLink place={current} />
        </div>
      )}
      {!clustered && (
        <div className="map-legend">
          <span>
            <MapMarkerIcon kind="stop" className="legend-marker" />
            {t("Things to do", "景点与游玩")}
          </span>
          <span className="food-legend">
            <MapMarkerIcon kind="food" className="legend-marker" />
            {t("Food & cafés", "美食与咖啡")}
          </span>
          <span className="airport-legend">
            <MapMarkerIcon kind="airport" className="legend-marker" />
            {t("Airports", "机场")}
          </span>
          <span className="stay-legend">
            <MapMarkerIcon kind="stay" className="legend-marker" />
            {t("Accommodation", "住宿")}
          </span>
        </div>
      )}
      {!clustered && (
        <div className="map-caption">
          <span>
            <MapPin size={13} />
            {visiblePlaces.length} {t("places", "个地点")}
          </span>
          {googleMapsPlace && (
            <a
              href={googleMapsPlace.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t("Open Google Maps", "打开谷歌地图")}
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      )}
    </section>
  );
}
