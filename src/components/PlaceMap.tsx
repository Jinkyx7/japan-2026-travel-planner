import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowUpRight, MapPin, Maximize2, Minimize2, X } from "lucide-react";
import type { Localized, Place } from "../types";
import type {
  MapboxMap,
  MapboxMarker,
  MapboxPin,
  MapCoordinates,
} from "../services/mapboxMap";
import { useTripPlaces } from "./TripPlaces";
import { useApp } from "./AppContext";
import { MapsLink } from "./UI";
import {
  mapMarkerKind,
  mapMarkerSvg,
  type MapMarkerKind,
} from "../lib/mapMarkers";
import { MapMarkerIcon } from "./MapMarkerIcon";
import {
  mapFilters,
  matchesMapFilters,
  toggleMapFilter,
  type MapFilter,
  type MapFilterSelection,
} from "../lib/mapFilters";

const token = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN?.trim();
const standardIcons: Partial<Record<MapFilter, MapMarkerKind>> = {
  food: "food",
  activities: "stop",
  stays: "stay",
  airports: "airport",
};
const standardFilters = mapFilters.map((option) => ({
  ...option,
  kind: standardIcons[option.id],
}));

export function MapFilterChips<Key extends string>({
  options,
  selected,
  onToggle,
}: {
  options: readonly (Localized & { id: Key; kind?: MapMarkerKind })[];
  selected: readonly Key[];
  onToggle: (id: Key) => void;
}) {
  const { lang, t } = useApp();
  return (
    <div
      className="chips map-filters"
      role="group"
      aria-label={t(
        "Filter by place type (select multiple)",
        "按地点类型筛选（可多选）",
      )}
    >
      {options.map(({ id, kind, ...label }) => {
        const active = id === "all" ? !selected.length : selected.includes(id);
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            className={active ? "active" : ""}
            onClick={() => onToggle(id)}
          >
            {kind && <MapMarkerIcon kind={kind} />}
            {label[lang]}
          </button>
        );
      })}
    </div>
  );
}

type MapStatus = "loading" | "ready" | "fallback";
type LocatedPlace = { place: Place; coordinates: MapCoordinates };
type MarkerEntry = {
  marker: MapboxMarker;
  content: HTMLDivElement;
  pin: MapboxPin;
  number?: number;
  group: LocatedPlace[];
};

const defaultMarkerKind = (place: Place) => mapMarkerKind(place.category);
const placeCategories: Record<Place["category"], Localized> = {
  attraction: { en: "Sightseeing", zh: "景点" },
  restaurant: { en: "Restaurant", zh: "餐厅" },
  cafe: { en: "Café", zh: "咖啡与甜点" },
  shopping: { en: "Shopping", zh: "购物" },
  hotel: { en: "Accommodation", zh: "住宿" },
  station: { en: "Station", zh: "车站" },
  transport: { en: "Transport", zh: "交通" },
  airport: { en: "Airport", zh: "机场" },
  photo: { en: "Photo stop", zh: "摄影" },
};

export function PlaceMap({
  places: providedPlaces,
  numbered = true,
  filters,
  onFiltersChange,
  showFilters = true,
  typeFilters,
  clustered = false,
  markerKind = defaultMarkerKind,
  renderDetails,
}: {
  places: Place[];
  numbered?: boolean;
  filters?: MapFilterSelection;
  onFiltersChange?: (filters: MapFilterSelection) => void;
  showFilters?: boolean;
  typeFilters?: ReactNode;
  clustered?: boolean;
  markerKind?: (place: Place) => MapMarkerKind;
  renderDetails?: (place: Place) => ReactNode;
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
  const [selection, setSelection] = useState<string[]>([]);
  const selectedId = selection.length === 1 ? selection[0] : undefined;
  const current = visiblePlaces.find(({ id }) => id === selectedId);
  const clusteredPlaces =
    selection.length > 1
      ? visiblePlaces.filter(({ id }) => selection.includes(id))
      : [];
  const closeCard = useCallback(() => setSelection([]), []);

  const [online, setOnline] = useState(navigator.onLine);
  const [mapStatus, setMapStatus] = useState<MapStatus>("loading");
  const status = online && token ? mapStatus : "fallback";
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [initialized, setInitialized] = useState(0);
  const mapRef = useRef<MapboxMap | null>(null);
  const langRef = useRef(lang);
  const activePlaceRef = useRef<string | undefined>(undefined);
  const viewportKeyRef = useRef<string | undefined>(undefined);
  const markersRef = useRef(new Map<string, MarkerEntry>());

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

  useEffect(() => {
    langRef.current = lang;
    if (status === "ready") mapRef.current?.setLanguage(lang);
  }, [lang, status]);

  // Keep the map mounted when opening the larger view or changing filters.
  useEffect(() => {
    const root = rootRef.current;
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
          onBackgroundClick: closeCard,
          initialCenter: clustered ? { lat: 35.68, lng: 139.72 } : undefined,
        });
        mapRef.current = map;
        let width = root.clientWidth;
        let height = root.clientHeight;
        resize = new ResizeObserver(() => {
          if (root.clientWidth === width && root.clientHeight === height)
            return;
          width = root.clientWidth;
          height = root.clientHeight;
          if (width && height) map.resize();
        });
        resize.observe(root);
        setInitialized((version) => version + 1);
      })
      .catch(fail);
    return cleanup;
  }, [online, clustered, closeCard]);

  useEffect(() => {
    mapRef.current?.setExpanded(expanded);
  }, [expanded, initialized]);

  useEffect(() => {
    activePlaceRef.current = current?.id;
    for (const { content, group } of markersRef.current.values()) {
      content.classList.toggle(
        "selected-map-marker",
        group.some(({ place }) => place.id === current?.id),
      );
    }
  }, [current]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const pins = visiblePlaces.flatMap((place) =>
      place.coordinates ? [{ place, coordinates: place.coordinates }] : [],
    );
    const order = new Map(places.map(({ id }, index) => [id, index + 1]));
    const markers = markersRef.current;

    function render() {
      if (!map) return;
      const groups: { x: number; y: number; members: LocatedPlace[] }[] = [];
      for (const pin of pins) {
        const { x, y } = map.project(pin.coordinates);
        const nearby =
          clustered &&
          groups.find((group) => Math.hypot(group.x - x, group.y - y) < 36);
        if (nearby) nearby.members.push(pin);
        else groups.push({ x, y, members: [pin] });
      }

      const remaining = new Set(markers.keys());
      for (const { members } of groups) {
        const [{ place, coordinates }] = members;
        const ids = members.map(({ place }) => place.id);
        const key = ids.join("|");
        const isCluster = ids.length > 1;
        const kind = isCluster ? "stop" : markerKind(place);
        const number = numbered && !isCluster ? order.get(place.id) : undefined;
        const name = lang === "en" ? place.nameEn : place.nameZh;
        const title = isCluster
          ? t(`${ids.length} grouped places`, `${ids.length} 个聚合地点`)
          : number
            ? `${number} · ${name}`
            : name;
        const pin = { coordinates, kind, title };
        const entry = markers.get(key);
        const content = entry?.content ?? document.createElement("div");
        const selected = members.some(
          ({ place }) => place.id === activePlaceRef.current,
        );

        if (!entry || entry.pin.kind !== kind || entry.number !== number) {
          content.className = isCluster
            ? "map-cluster"
            : `place-marker marker-${kind}`;
          if (isCluster) content.textContent = String(ids.length);
          else content.innerHTML = mapMarkerSvg(kind, number);
          content.dataset.placeIds = key;
        }
        content.classList.toggle("selected-map-marker", selected);
        remaining.delete(key);

        if (entry) {
          if (
            entry.pin.title !== title ||
            entry.pin.kind !== kind ||
            entry.pin.coordinates.lat !== coordinates.lat ||
            entry.pin.coordinates.lng !== coordinates.lng
          )
            entry.marker.update(pin);
          entry.pin = pin;
          entry.number = number;
          entry.group = members;
          continue;
        }

        const marker = map.addMarker(pin, content, () => {
          const group = markers.get(key)?.group ?? members;
          if (
            isCluster &&
            map.expandCluster(group.map(({ coordinates }) => coordinates))
          ) {
            closeCard();
          } else {
            setSelection(ids);
          }
        });
        markers.set(key, { marker, content, pin, number, group: members });
      }
      for (const key of remaining) {
        markers.get(key)?.marker.remove();
        markers.delete(key);
      }
    }

    const viewportKey = pins
      .map(
        ({ place, coordinates }) =>
          `${place.id}:${coordinates.lat},${coordinates.lng}`,
      )
      .join("|");
    if (viewportKey !== viewportKeyRef.current) {
      map.showPoints(pins.map(({ coordinates }) => coordinates));
      viewportKeyRef.current = viewportKey;
    }
    render();
    if (clustered) return map.onMoveEnd(render);
  }, [
    initialized,
    places,
    visiblePlaces,
    lang,
    t,
    numbered,
    clustered,
    markerKind,
    closeCard,
  ]);

  function toggleExpanded() {
    const stage = stageRef.current;
    if (!stage) return;
    if (stage.open) stage.close();
    else {
      stage.showModal();
      setExpanded(true);
    }
  }

  return (
    <section className="map-panel" aria-label={t("Places map", "地点地图")}>
      <dialog
        ref={stageRef}
        className="map-stage"
        role={expanded ? undefined : "presentation"}
        aria-label={
          expanded ? t("Expanded places map", "放大的地点地图") : undefined
        }
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget && expanded)
            event.currentTarget.close();
        }}
      >
        {typeFilters ??
          (showFilters && (
            <MapFilterChips
              options={standardFilters}
              selected={activeFilters}
              onToggle={(id) =>
                (onFiltersChange ?? setLocalFilters)(
                  toggleMapFilter(activeFilters, id),
                )
              }
            />
          ))}
        <div className="map-viewport">
          <div
            ref={rootRef}
            className="embedded-map"
            role="region"
            aria-label={t("Interactive places map", "互动地点地图")}
            hidden={status === "fallback"}
          />
          {(status === "ready" || expanded) && (
            <button
              type="button"
              className="map-expand-button"
              aria-label={
                expanded
                  ? t("Close expanded map", "关闭放大地图")
                  : t("Expand map", "放大地图")
              }
              onClick={toggleExpanded}
            >
              {expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
              {expanded ? t("Close", "关闭") : t("Expand", "放大")}
            </button>
          )}
          {status === "loading" && (
            <div className="map-loading" role="status">
              {t("Loading map…", "正在加载地图…")}
            </div>
          )}
          {status === "fallback" && (
            <div className="map-fallback">
              <div className="map-fallback-title">
                <MapPin size={22} />
                <h3>{t("Map unavailable", "地图暂时无法加载")}</h3>
              </div>
              {visiblePlaces.length > 0 && (
                <details className="map-fallback-links">
                  <summary>
                    {t(
                      "Open a place in Google Maps",
                      "在 Google Maps 中打开地点",
                    )}
                  </summary>
                  <div className="map-stops">
                    {visiblePlaces.map((place) => (
                      <a
                        key={place.id}
                        href={place.googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {lang === "en" ? place.nameEn : place.nameZh}{" "}
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </details>
              )}
            </div>
          )}
          {!visiblePlaces.length && (
            <p className="map-empty" role="status">
              {t("No places match these filters.", "当前筛选条件下没有地点。")}
            </p>
          )}
          {status === "ready" && current && (
            <MapPlaceCard
              key={current.id}
              place={current}
              kind={markerKind(current)}
              details={renderDetails}
              onClose={closeCard}
            />
          )}
          {status === "ready" && clusteredPlaces.length > 1 && (
            <section
              className="map-info-card"
              aria-label={t("Nearby pins", "相邻图钉")}
            >
              <div className="map-info-heading">
                <strong>{t("Choose a place", "选择地点")}</strong>
                <button
                  type="button"
                  className="icon-button map-card-close"
                  aria-label={t("Close place card", "关闭地点卡片")}
                  onClick={closeCard}
                >
                  <X size={16} />
                </button>
              </div>
              <div className="map-nearby-pins">
                {clusteredPlaces.map((place) => (
                  <button
                    type="button"
                    key={place.id}
                    onClick={() => setSelection([place.id])}
                  >
                    <MapMarkerIcon kind={markerKind(place)} />
                    {lang === "en" ? place.nameEn : place.nameZh}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </dialog>
    </section>
  );
}

function MapPlaceCard({
  place,
  kind,
  details,
  onClose,
}: {
  place: Place;
  kind: MapMarkerKind;
  details?: (place: Place) => ReactNode;
  onClose: () => void;
}) {
  const { lang, t } = useApp();
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const notes = place.notes?.[lang];
  const canExpand = Boolean(details || notes || place.website);
  return (
    <section className="map-info-card" aria-label={t("Place card", "地点卡片")}>
      <div className="map-info-heading">
        <MapMarkerIcon kind={kind} />
        <div className="map-info-name">
          <strong>{lang === "en" ? place.nameEn : place.nameZh}</strong>
          <small>
            {kind === "camera"
              ? t("Cameras", "相机")
              : kind === "outdoor"
                ? t("Outdoor gear", "户外装备")
                : placeCategories[place.category][lang]}
          </small>
        </div>
        <button
          type="button"
          className="icon-button map-card-close"
          aria-label={t("Close place card", "关闭地点卡片")}
          onClick={onClose}
        >
          <X size={16} />
        </button>
      </div>
      <div className="map-info-actions">
        <MapsLink place={place} />
        {canExpand && (
          <button
            type="button"
            className="text-link"
            aria-expanded={open}
            aria-controls={detailId}
            onClick={() => setOpen(!open)}
          >
            {open
              ? t("Hide details", "收起简介")
              : t("See details", "查看简介")}
          </button>
        )}
      </div>
      {canExpand && (
        <div id={detailId} className="map-info-details" hidden={!open}>
          {open &&
            (details ? (
              details(place)
            ) : (
              <>
                {notes && <p>{notes}</p>}
                {place.website && (
                  <a
                    className="text-link"
                    href={place.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("Official website", "官方网站")}{" "}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </>
            ))}
        </div>
      )}
    </section>
  );
}
