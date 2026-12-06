import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { useApp } from "./AppContext";
import { useTripPlaces } from "./TripPlaces";
import { MapFilterChips, PlaceMap } from "./PlaceMap";
import { MultiFilter } from "./MultiFilter";
import { itinerary } from "../data/itinerary";
import {
  tokyoAreas,
  tokyoCategories,
  tokyoDates,
  tokyoPois,
  tokyoPoiById,
  tokyoPriorities,
  type TokyoCategory,
  type TokyoDate,
  type TokyoPoi,
} from "../data/tokyoCatalog";
import {
  mainTokyoPlaceIds,
  tokyoPlaceMode,
  type TokyoPlaceMode,
  type TokyoPlan,
} from "../lib/tokyoPlan";
import { mapMarkerKind, type MapMarkerKind } from "../lib/mapMarkers";
import type { Place } from "../types";

const categoryFilters = [
  { id: "all", en: "All places", zh: "全部" },
  { id: "outdoor", kind: "outdoor", en: "Outdoor", zh: "户外" },
  { id: "camera", kind: "camera", en: "Cameras", zh: "相机" },
  { id: "shopping", kind: "shopping", en: "Shopping", zh: "购物" },
  { id: "stop", kind: "stop", en: "Sightseeing", zh: "景点与活动" },
  { id: "food", kind: "food", en: "Food", zh: "美食" },
  { id: "travel", kind: "stay", en: "Travel & stay", zh: "交通与住宿" },
] as const;
type MapCategory = Exclude<(typeof categoryFilters)[number]["id"], "all">;
const groups: Record<TokyoCategory, MapCategory> = {
  outdoor: "outdoor",
  camera: "camera",
  fashion: "shopping",
  secondhand: "shopping",
  flea: "shopping",
  beauty: "shopping",
  lifestyle: "shopping",
  anime: "stop",
  art: "stop",
  seasonal: "stop",
  deck: "stop",
  sightseeing: "stop",
  food: "food",
  travel: "travel",
};
const priorityOptions = ["P1", "P2", "P3"] as const;
type Priority = (typeof priorityOptions)[number];
const modeLabels = {
  all: { en: "All places", zh: "全部地点" },
  main: { en: "Main Itinerary", zh: "主要行程" },
  optional: { en: "Optional Places", zh: "顺路可选" },
  extra: { en: "Extra Places", zh: "额外候选" },
};
const dailyModes = ["all", "main", "optional"] as const;
const allModes = [...dailyModes, "extra"] as const;
const searchablePlaces = new Map(
  tokyoPois.map((place) => [
    place.id,
    [
      place.nameEn,
      place.nameZh,
      place.nameJa,
      place.address,
      ...Object.values(tokyoAreas[place.district]),
      ...Object.values(tokyoCategories[place.topic]),
      ...(place.brands?.map(({ name }) => name) ?? []),
      ...(place.tags ?? []),
    ]
      .join(" ")
      .toLowerCase(),
  ]),
);

function tokyoMarkerKind(place: Place): MapMarkerKind {
  const group = groups[tokyoPoiById[place.id].topic];
  return group === "travel" ? mapMarkerKind(place.category) : group;
}

function renderTokyoDetails(place: Place) {
  return <TokyoPlaceDetail place={tokyoPoiById[place.id]} />;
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
  const filterGroup = useId();
  const [dateFilter, setDateFilter] = useState<TokyoDate[]>([]);
  const [categories, setCategories] = useState<MapCategory[]>([]);
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [mode, setMode] = useState(initialMode);
  const [query, setQuery] = useState("");
  const dates = useMemo(() => (day ? [day] : dateFilter), [day, dateFilter]);

  const mainIds = useMemo(
    () =>
      mainTokyoPlaceIds(
        dates.length
          ? itinerary.filter(({ date }) =>
              dates.some((value) => value === date),
            )
          : itinerary,
        plan,
      ),
    [dates, plan],
  );

  const visible = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return tokyoPois.filter(
      (place) =>
        !place.unavailable &&
        (!dates.length || place.dates.some((date) => dates.includes(date))) &&
        (!day || !place.plan || place.plan === plan) &&
        (!categories.length || categories.includes(groups[place.topic])) &&
        (!priorities.length ||
          priorities.some((priority) => priority === place.priority)) &&
        (mode === "all" || tokyoPlaceMode(place, mainIds) === mode) &&
        terms.every((term) => searchablePlaces.get(place.id)?.includes(term)),
    );
  }, [dates, day, plan, categories, priorities, mode, mainIds, query]);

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
      <div className="tokyo-filter-grid">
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
          label={t("Priority", "优先级")}
          allLabel={t("All priorities", "全部优先级")}
          selected={priorities}
          onChange={setPriorities}
          options={priorityOptions.map((key) => ({
            key,
            label: tokyoPriorities[key][lang],
          }))}
        />
        <label className="tokyo-scope">
          <span>{t("Itinerary", "行程范围")}</span>
          <select
            value={mode}
            onChange={(event) => {
              const next = event.target.value as TokyoPlaceMode;
              setMode(next);
              if (next === "extra") setDateFilter([]);
            }}
          >
            {(day ? dailyModes : allModes).map((key) => (
              <option value={key} key={key}>
                {modeLabels[key][lang]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <PlaceMap
        places={visible}
        numbered={false}
        clustered
        markerKind={tokyoMarkerKind}
        renderDetails={renderTokyoDetails}
        typeFilters={
          <MapFilterChips<(typeof categoryFilters)[number]["id"]>
            options={categoryFilters}
            selected={categories}
            onToggle={(id) =>
              setCategories((current) =>
                id === "all"
                  ? []
                  : current.includes(id)
                    ? current.filter((key) => key !== id)
                    : [...current, id],
              )
            }
          />
        }
      />
    </section>
  );
}

function TokyoPlaceDetail({ place }: { place: TokyoPoi }) {
  const { lang, t } = useApp();
  const { places } = useTripPlaces();
  const mapped = places[place.id] ?? place;
  const [imageFailed, setImageFailed] = useState(false);
  const [name, unknown] = [
    lang === "en" ? place.nameEn : place.nameZh,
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
    <div
      className="tokyo-place-detail"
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
          {tokyoCategories[place.topic][lang]} ·{" "}
          {tokyoAreas[place.district][lang]}
        </span>
        {place.nameJa !== name && <span className="ja">{place.nameJa}</span>}
        <p>
          {priorityOptions.some((id) => id === place.priority) && (
            <span className={`tokyo-priority priority-${place.priority}`}>
              {tokyoPriorities[place.priority][lang]}
            </span>
          )}{" "}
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
      </div>
    </div>
  );
}
