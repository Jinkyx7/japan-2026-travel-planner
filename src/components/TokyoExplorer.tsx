import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Binoculars,
  Camera,
  Gamepad2,
  MapPin,
  Mountain,
  Palette,
  Shirt,
  ShoppingBag,
  Sparkles,
  Store,
  TrainFront,
  Utensils,
  WandSparkles,
  Search,
} from "lucide-react";
import { useApp } from "./AppContext";
import { useTripPlaces } from "./TripPlaces";
import { PlaceMap } from "./PlaceMap";
import { MultiFilter } from "./MultiFilter";
import { itinerary } from "../data/itinerary";
import {
  tokyoAreas,
  tokyoCategories,
  tokyoDates,
  tokyoPois,
  tokyoPoiById,
  tokyoPriorities,
  type TokyoArea,
  type TokyoCategory,
  type TokyoDate,
  type TokyoPoi,
  type TokyoPriority,
} from "../data/tokyoCatalog";
import {
  mainTokyoPlaceIds,
  tokyoPlaceMode,
  type TokyoPlaceMode,
  type TokyoPlan,
} from "../lib/tokyoPlan";
import { readStored, writeStored } from "../services/storage";
import type { Language } from "../types";

const icons = {
  outdoor: Mountain,
  fashion: Shirt,
  secondhand: Shirt,
  camera: Camera,
  flea: Store,
  beauty: WandSparkles,
  lifestyle: ShoppingBag,
  anime: Gamepad2,
  art: Palette,
  seasonal: Sparkles,
  deck: Binoculars,
  sightseeing: MapPin,
  food: Utensils,
  travel: TrainFront,
};

const mapSymbols: Record<TokyoCategory, { glyph: string; color: string }> = {
  outdoor: { glyph: "▲", color: "#286550" },
  fashion: { glyph: "♢", color: "#70486e" },
  secondhand: { glyph: "↻", color: "#765454" },
  camera: { glyph: "◉", color: "#304e71" },
  flea: { glyph: "▦", color: "#765b2f" },
  beauty: { glyph: "✦", color: "#903f66" },
  lifestyle: { glyph: "◇", color: "#79573c" },
  anime: { glyph: "✚", color: "#584879" },
  art: { glyph: "✺", color: "#7d4e2e" },
  seasonal: { glyph: "✧", color: "#9d4242" },
  deck: { glyph: "⌂", color: "#3d535f" },
  sightseeing: { glyph: "◆", color: "#395f54" },
  food: { glyph: "●", color: "#95502f" },
  travel: { glyph: "↗", color: "#465977" },
};
const markerFor = (id: string) => mapSymbols[tokyoPoiById[id].topic];
const modeLabels = {
  all: { en: "All places", zh: "全部地点" },
  main: { en: "Main Itinerary", zh: "主要行程" },
  optional: { en: "Optional Places", zh: "顺路可选" },
  extra: { en: "Extra Places", zh: "额外候选" },
};
const statusLabels = {
  visited: { en: "Visited", zh: "已去过" },
  wishlist: { en: "Wishlist", zh: "想去" },
  skipped: { en: "Skipped", zh: "已跳过" },
};
type PoiStatus = keyof typeof statusLabels;
const storedStatusesKey = "tokyo-place-statuses";
function readStatuses(): Record<string, PoiStatus> {
  try {
    return Object.fromEntries(
      Object.entries(
        readStored<Record<string, string>>(storedStatusesKey, {}),
      ).filter(([, value]) => Object.hasOwn(statusLabels, value)),
    ) as Record<string, PoiStatus>;
  } catch {
    return {};
  }
}

export function TokyoExplorer({
  day,
  plan,
  initialMode = "all",
}: {
  day?: TokyoDate;
  plan: TokyoPlan;
  initialMode?: TokyoPlaceMode;
}) {
  const { lang, t } = useApp();
  const { places: tripPlaces } = useTripPlaces();
  const filterGroup = useId();
  const [dateFilter, setDateFilter] = useState<TokyoDate[]>([]);
  const [districts, setDistricts] = useState<TokyoArea[]>([]);
  const [topics, setTopics] = useState<(TokyoCategory | "used")[]>([]);
  const [priorities, setPriorities] = useState<TokyoPriority[]>([]);
  const [mode, setMode] = useState(initialMode);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>();
  const [focusRequest, setFocusRequest] = useState<{ id: string }>();
  const [cluster, setCluster] = useState<string[]>([]);
  const [statuses, setStatuses] = useState(readStatuses);
  const [saveError, setSaveError] = useState(false);
  const selectedRow = useRef<HTMLButtonElement>(null);
  const mapSection = useRef<HTMLDivElement>(null);
  const clusterPanel = useRef<HTMLDivElement>(null);
  const detailPanel = useRef<HTMLDivElement>(null);
  const modeChoices: TokyoPlaceMode[] = day
    ? ["all", "main", "optional"]
    : ["all", "main", "optional", "extra"];
  const dates = useMemo(() => (day ? [day] : dateFilter), [day, dateFilter]);
  const days = useMemo(
    () =>
      dates.length
        ? itinerary.filter((entry) => dates.some((date) => date === entry.date))
        : itinerary,
    [dates],
  );
  const mainIds = useMemo(() => mainTokyoPlaceIds(days, plan), [days, plan]);

  const inScope = useMemo(
    () =>
      tokyoPois.filter(
        (place) =>
          !place.unavailable &&
          (!dates.length || place.dates.some((date) => dates.includes(date))) &&
          (!day || !place.plan || place.plan === plan),
      ),
    [day, dates, plan],
  );
  const regionList = (Object.keys(tokyoAreas) as TokyoArea[]).filter(
    (region) => !day || inScope.some((p) => p.district === region),
  );
  const visible = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return inScope.filter(
      (p) =>
        (!districts.length || districts.includes(p.district)) &&
        (!topics.length ||
          topics.includes(p.topic) ||
          (topics.includes("used") && p.tags?.includes("Secondhand"))) &&
        (!priorities.length || priorities.includes(p.priority)) &&
        (mode === "all" || tokyoPlaceMode(p, mainIds) === mode) &&
        terms.every((term) => searchable(p).includes(term)),
    );
  }, [inScope, districts, topics, priorities, mode, query, mainIds]);

  const current = visible.find((place) => place.id === selectedId);
  const clusterPlaces = cluster.flatMap(
    (id) => visible.find((place) => place.id === id) ?? [],
  );
  const unmapped = visible.filter(
    (p) => !(tripPlaces[p.id]?.coordinates ?? p.coordinates),
  ).length;
  const onMarker = useCallback((id: string) => {
    setSelectedId(id);
    setCluster([]);
    setSaveError(false);
    requestAnimationFrame(() => {
      const target = window.matchMedia("(max-width: 760px)").matches
        ? detailPanel.current
        : selectedRow.current;
      target?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }, []);
  const onCluster = useCallback((ids: string[]) => {
    setCluster(ids);
    requestAnimationFrame(() =>
      clusterPanel.current?.scrollIntoView({ block: "nearest" }),
    );
  }, []);

  function selectFromList(id: string) {
    setSelectedId(id);
    setFocusRequest({ id });
    setSaveError(false);
    if (window.matchMedia("(max-width: 760px)").matches)
      mapSection.current?.scrollIntoView({ block: "start" });
  }

  useEffect(() => {
    const sync = () => setStatuses(readStatuses());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function setPlaceStatus(id: string, value: string) {
    const next = { ...readStatuses() };
    if (Object.hasOwn(statusLabels, value)) next[id] = value as PoiStatus;
    else delete next[id];
    try {
      writeStored(storedStatusesKey, next);
      setStatuses(next);
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }

  return (
    <section
      className="tokyo-explorer"
      aria-label={t("Tokyo places explorer", "东京地点探索")}
    >
      <div className="section-heading tokyo-explorer-heading">
        <h2>
          {day
            ? t("Nearby Places", "附近地点")
            : t("All Tokyo Places", "东京地点总览")}
        </h2>
        {day && (
          <Link className="text-link" to="/map?area=Tokyo">
            {t("All Tokyo Places", "东京地点总地图")} <ArrowUpRight size={15} />
          </Link>
        )}
      </div>
      <div className="panel tokyo-controls">
        <div className={`tokyo-filter-grid${day ? " is-day" : ""}`}>
          <label className="tokyo-search">
            <span>{t("Search places", "搜索地点")}</span>
            <span className="tokyo-search-field">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("Place or brand", "地点或品牌")}
              />
            </span>
          </label>
          {!day && (
            <MultiFilter
              group={filterGroup}
              label={t("Date", "日期")}
              allLabel={t("All dates", "全部日期")}
              selected={dateFilter}
              onChange={(next) => {
                setDateFilter(next);
                if (next.length && mode === "extra") setMode("all");
              }}
              options={tokyoDates.map((key) => ({
                key,
                label: t(`Dec ${key.slice(-2)}`, `12 月 ${key.slice(-2)} 日`),
              }))}
            />
          )}
          <MultiFilter
            group={filterGroup}
            label={t("Area", "区域")}
            allLabel={t("All areas", "全部区域")}
            selected={districts}
            onChange={setDistricts}
            options={regionList.map((key) => ({
              key,
              label: tokyoAreas[key][lang],
            }))}
          />
          <MultiFilter<TokyoCategory | "used">
            group={filterGroup}
            label={t("Category", "类别")}
            allLabel={t("All categories", "全部类别")}
            selected={topics}
            onChange={setTopics}
            options={[
              ...(Object.keys(tokyoCategories) as TokyoCategory[]).map(
                (key) => ({
                  key,
                  label: tokyoCategories[key][lang],
                }),
              ),
              {
                key: "used",
                label: t("Secondhand · all goods", "所有二手商品"),
              },
            ]}
          />
          <MultiFilter
            group={filterGroup}
            label={t("Priority", "优先级")}
            allLabel={t("All priorities", "全部优先级")}
            selected={priorities}
            onChange={setPriorities}
            options={(Object.keys(tokyoPriorities) as TokyoPriority[]).map(
              (key) => ({
                key,
                label: tokyoPriorities[key][lang],
              }),
            )}
          />
        </div>
        <div
          className="chips tokyo-mode"
          role="group"
          aria-label={t("Place list", "地点清单")}
        >
          {modeChoices.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              className={mode === key ? "active" : ""}
              onClick={() => {
                setMode(key);
                if (key === "extra" && dateFilter.length) setDateFilter([]);
              }}
            >
              {modeLabels[key][lang]}
            </button>
          ))}
        </div>
      </div>
      <div className="tokyo-map-layout">
        <div className="tokyo-map-column" ref={mapSection}>
          <PlaceMap
            places={visible}
            showFilters={false}
            numbered={false}
            explorer={{
              selectedId: current?.id,
              focusRequest:
                current?.id === focusRequest?.id ? focusRequest : undefined,
              onSelect: onMarker,
              onCluster,
              markerFor,
            }}
          />
          {clusterPlaces.length > 1 && (
            <div
              ref={clusterPanel}
              className="panel tokyo-cluster-list"
              aria-label={t("Places in this marker", "此聚合标记内的地点")}
            >
              <div className="tokyo-cluster-heading">
                <strong>
                  {t("Places in this marker", "此聚合标记内的地点")}
                </strong>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setCluster([])}
                >
                  {t("Close", "关闭")}
                </button>
              </div>
              {clusterPlaces.map((place) => (
                <button
                  className="text-link"
                  type="button"
                  key={place.id}
                  onClick={() => {
                    selectFromList(place.id);
                    setCluster([]);
                  }}
                >
                  {placeName(place, lang)}
                </button>
              ))}
            </div>
          )}
          {current && (
            <div ref={detailPanel}>
              <TokyoPlaceDetail
                key={current.id}
                place={current}
                status={statuses[current.id]}
                onStatus={setPlaceStatus}
                saveError={saveError}
              />
            </div>
          )}
        </div>
        <div className="panel tokyo-results">
          <div className="tokyo-results-heading" aria-live="polite">
            <strong>
              {t(`${visible.length} places`, `${visible.length} 个地点`)}
            </strong>
            {unmapped > 0 && (
              <small>
                {t(
                  `${unmapped} awaiting map coordinates`,
                  `${unmapped} 个坐标待确认`,
                )}
              </small>
            )}
          </div>
          {visible.length ? (
            <ul className="tokyo-result-list">
              {visible.map((p) => {
                const Icon = icons[p.topic];
                const active = current?.id === p.id;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      ref={active ? selectedRow : null}
                      aria-pressed={active}
                      onClick={() => selectFromList(p.id)}
                    >
                      <span
                        className="tokyo-poi-icon"
                        style={{ color: mapSymbols[p.topic].color }}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="tokyo-result-copy">
                        <strong>{placeName(p, lang)}</strong>
                        <small>
                          {tokyoAreas[p.district][lang]} ·{" "}
                          {tokyoCategories[p.topic][lang]}
                        </small>
                        {p.plan && (
                          <small>
                            {t("Plan", "方案")} {p.plan}
                          </small>
                        )}
                        {statuses[p.id] && (
                          <small>{statusLabels[statuses[p.id]][lang]}</small>
                        )}
                      </span>
                      <span className={`tokyo-priority priority-${p.priority}`}>
                        {tokyoPriorities[p.priority][lang]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="tokyo-no-results">
              {t("No places match these filters.", "当前筛选条件下没有地点。")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function placeName(p: TokyoPoi, lang: Language) {
  return lang === "en" ? p.nameEn : p.nameZh;
}

function searchable(p: TokyoPoi) {
  return [
    p.nameEn,
    p.nameZh,
    p.nameJa,
    p.address,
    ...Object.values(tokyoAreas[p.district]),
    ...Object.values(tokyoCategories[p.topic]),
    ...(p.brands?.map(({ name }) => name) ?? []),
    ...(p.tags ?? []),
  ]
    .join(" ")
    .toLowerCase();
}

function TokyoPlaceDetail({
  place,
  status,
  onStatus,
  saveError,
}: {
  place: TokyoPoi;
  status?: PoiStatus;
  onStatus: (id: string, value: string) => void;
  saveError: boolean;
}) {
  const { lang, t } = useApp();
  const { places } = useTripPlaces();
  const mapped = places[place.id] ?? place;
  const Icon = icons[place.topic];
  const [imageFailed, setImageFailed] = useState(false);
  const [name, unknown] = [
    placeName(place, lang),
    t("To be verified", "待核实"),
  ];
  const dateHours = place.specialHolidayHours?.[lang] ?? unknown;
  const verification =
    place.verificationStatus === "verified"
      ? t("Trip-date details checked", "旅行日期资料已核对")
      : mapped.coordinates || place.sourceUrl || place.website
        ? t("Some details pending", "部分资料待确认")
        : unknown;
  const directionUrl = new URL("https://www.google.com/maps/dir/");
  directionUrl.searchParams.set("api", "1");
  const query = new URL(mapped.googleMapsUrl).searchParams.get("query");
  directionUrl.searchParams.set(
    "destination",
    query ?? place.address ?? place.nameJa,
  );
  if (mapped.googlePlaceId)
    directionUrl.searchParams.set("destination_place_id", mapped.googlePlaceId);

  return (
    <article
      className="panel tokyo-place-detail"
      aria-label={t("Place details", "地点详情")}
    >
      {place.imageUrl && !imageFailed && (
        <figure className="tokyo-detail-figure">
          <img
            className="tokyo-detail-photo"
            src={place.imageUrl}
            alt={name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
          {place.imageCaption && (
            <figcaption>{place.imageCaption[lang]}</figcaption>
          )}
        </figure>
      )}
      <div className="tokyo-detail-content">
        <span className="tokyo-detail-category">
          <Icon size={17} aria-hidden="true" />
          {tokyoCategories[place.topic][lang]} ·{" "}
          {tokyoAreas[place.district][lang]}
        </span>
        <h3>{name}</h3>
        {place.nameJa !== name && <span className="ja">{place.nameJa}</span>}
        <p>
          <span className={`tokyo-priority priority-${place.priority}`}>
            {tokyoPriorities[place.priority][lang]}
          </span>{" "}
          <span className="tokyo-verify">{verification}</span>
        </p>
        {mapped.notes && <p>{mapped.notes[lang]}</p>}
        <dl className="tokyo-detail-facts">
          <dt>{t("Address", "地址")}</dt>
          <dd>
            {place.address ??
              (mapped.mapReference ? mapped.mapReference[lang] : unknown)}
          </dd>
          <dt>{t("Regular hours", "平时营业时间")}</dt>
          <dd>{place.openingHours?.[lang] ?? unknown}</dd>
          <dt>{t("Trip-date hours · JST", "旅行日期营业时间 · JST")}</dt>
          <dd>{dateHours}</dd>
          {place.ticketPrice && (
            <>
              <dt>{t("Tickets", "门票")}</dt>
              <dd>{place.ticketPrice[lang]}</dd>
            </>
          )}
          {place.reservationRequired !== undefined && (
            <>
              <dt>{t("Entry reservation", "入场预约")}</dt>
              <dd>
                {place.reservationRequired
                  ? t("Required", "需要")
                  : t("Optional / walk-in available", "可选／可现场入场")}
              </dd>
            </>
          )}
          <dt>{t("Official website", "官方网站")}</dt>
          <dd>
            {mapped.website ? (
              <a href={mapped.website} target="_blank" rel="noreferrer">
                {t("Open official site", "打开官网")} <ArrowUpRight size={13} />
              </a>
            ) : (
              unknown
            )}
          </dd>
        </dl>
        {!!place.brands?.length && (
          <div className="tokyo-brands">
            <strong>
              {t("Japanese brands to look for", "可留意的日本品牌")}
            </strong>
            <ul>
              {place.brands.map(({ name, floor, sourceUrl }) => (
                <li key={name}>
                  <a href={sourceUrl} target="_blank" rel="noreferrer">
                    {name}
                    {floor ? ` · ${floor}` : ""} <ArrowUpRight size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {!mapped.coordinates && (
          <p className="map-help">
            {t(
              "Map position to be verified. Check the result before navigating.",
              "坐标待核实。导航前请确认搜索结果。",
            )}
          </p>
        )}
        <div className="restaurant-links">
          <a
            className="text-link"
            href={directionUrl.href}
            target="_blank"
            rel="noreferrer"
          >
            {t("Google Maps directions", "Google Maps 导航")}{" "}
            <ArrowUpRight size={14} />
          </a>
          {place.sourceUrl && place.sourceUrl !== mapped.website && (
            <a
              className="text-link"
              href={place.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t("Source", "资料来源")} <ArrowUpRight size={14} />
            </a>
          )}
          {place.mapSourceUrl && (
            <a
              className="text-link"
              href={place.mapSourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t("Map source", "定位来源")} <ArrowUpRight size={14} />
            </a>
          )}
        </div>
        {place.lastVerified && (
          <p className="map-help">
            {t("Checked", "最近核对")} {place.lastVerified}
          </p>
        )}
        <label className="tokyo-status">
          {t("My place status", "我的地点状态")}
          <select
            value={status ?? ""}
            onChange={(event) => onStatus(place.id, event.target.value)}
          >
            <option value="">{t("No status", "未标记")}</option>
            {Object.entries(statusLabels).map(([key, value]) => (
              <option key={key} value={key}>
                {value[lang]}
              </option>
            ))}
          </select>
        </label>
        {saveError && (
          <p role="alert">
            {t("Could not save on this device.", "无法保存在此设备。")}
          </p>
        )}
      </div>
    </article>
  );
}
