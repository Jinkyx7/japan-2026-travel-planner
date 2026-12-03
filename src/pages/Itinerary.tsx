import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  TrainFront,
  Bus,
  Plane,
  Footprints,
  Utensils,
  BedDouble,
  Check,
  NotebookPen,
  ChevronRight,
  Star,
} from "lucide-react";
import { useApp } from "../components/AppContext";
import { PageHeading, Tabs, MapsLink, EmptyState } from "../components/UI";
import { PlaceMap } from "../components/PlaceMap";
import { FoodCards } from "./Places";
import { itinerary } from "../data/itinerary";
import { useTripPlaces } from "../components/TripPlaces";
import { areaNames } from "../data/trip";
import { dateLabel } from "../lib/trip";
import { readStored, writeStored } from "../services/storage";
import { directionsUrl } from "../services/mapService";
import { itineraryPhoto } from "../data/destinationPhotos";
import { dayMapPlaces } from "../lib/dayMap";
import { PaymentBadge, useLinkedExpenses } from "../components/LinkedPayments";
import { stayExpenseId, stopExpenseTarget } from "../lib/expenseLinks";
import { accommodationByPlace } from "../data/accommodations";
import { TokyoExplorer } from "../components/TokyoExplorer";
import { TokyoTowerSighting } from "../components/TokyoTowerSighting";
import { tokyoDates, tokyoPoiById } from "../data/tokyoCatalog";
import {
  readTowerSighting,
  tokyoPlan,
  towerSightingKey,
  type TokyoPlaceMode,
  type TowerSighting,
} from "../lib/tokyoPlan";
export function Itinerary() {
  const { t, lang } = useApp();
  const [region, setRegion] = useState("all");
  const days = itinerary.filter(
    (d) =>
      region === "all" ||
      (region === "tokyo" ? d.area === "Tokyo" : d.area !== "Tokyo"),
  );
  return (
    <>
      <PageHeading
        eyebrow={t(
          "ONE TRIP. COUNTLESS LITTLE MOMENTS.",
          "一段旅程，无数美好时刻。",
        )}
        title={t("The itinerary", "行程总览")}
        subtitle={t(
          "Hokkaido & Tokyo · 19–29 December · 11 days",
          "北海道与东京 · 12月19–29日 · 11天",
        )}
        action={
          <Link className="button secondary" to="/map?area=Tokyo">
            <MapPin size={17} />
            {t("All Tokyo Places", "东京地点总地图")}
          </Link>
        }
      />
      <div className="chips">
        {[
          ["all", "All days", "全部"],
          ["hokkaido", "Hokkaido", "北海道"],
          ["tokyo", "Tokyo", "东京"],
        ].map(([v, en, zh]) => (
          <button
            key={v}
            aria-pressed={region === v}
            className={region === v ? "active" : ""}
            onClick={() => setRegion(v)}
          >
            {t(en, zh)}
          </button>
        ))}
      </div>
      <div className="itinerary-list">
        {days.map((day) => {
          const photo = itineraryPhoto(day, lang);
          return (
            <Link
              className={"day-card " + (day.pending ? "pending" : "")}
              to={"/itinerary/" + day.id}
              key={day.id}
            >
              <div className="day-date">
                <span>DEC</span>
                <strong>{day.date.slice(-2)}</strong>
                <small>{dateLabel(day.date, lang, { weekday: "short" })}</small>
              </div>
              <div
                className={
                  "day-art art-" + day.area.split(" ")[0].toLowerCase()
                }
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.thumbnailPosition }}
                />
              </div>
              <div className="day-copy">
                <span className="eyebrow">
                  {t(
                    `DAY ${itinerary.indexOf(day) + 1}`,
                    `第${itinerary.indexOf(day) + 1}天`,
                  )}
                </span>
                <h3>
                  {lang === "en" ? day.area : areaNames[day.area]}{" "}
                  <span>{day.nameJa}</span>
                </h3>
                <p>{day.summary[lang]}</p>
              </div>
              <span className="day-tag">
                {day.pending
                  ? t("To be planned", "待规划")
                  : day.id === "dec-23"
                    ? t("Guided tour", "跟团游")
                    : day.items.some((item) => item.plan)
                      ? t("Plan A / B", "A / B 方案")
                      : day.name[lang]}
              </span>
              <ChevronRight size={19} />
            </Link>
          );
        })}
      </div>
    </>
  );
}
export function DayDetail() {
  const { dayId } = useParams();
  const day = itinerary.find((d) => d.id === dayId);
  if (!day)
    return (
      <EmptyState title="Day not found">
        <Link to="/itinerary">Back to itinerary</Link>
      </EmptyState>
    );
  return <DayContent key={day.id} day={day} />;
}
function DayContent({ day }: { day: (typeof itinerary)[number] }) {
  const { places } = useTripPlaces();
  const { t, lang } = useApp();
  const [tab, setTab] = useState("timeline");
  const [searchParams, setSearchParams] = useSearchParams();
  const tokyoDate = tokyoDates.find((date) => date === day.date);
  const [sighting, setSighting] = useState(readTowerSighting);
  const [sightingError, setSightingError] = useState(false);
  const [mapMode, setMapMode] = useState<TokyoPlaceMode>("all");
  const plan =
    day.id === "dec-28"
      ? tokyoPlan(sighting, searchParams.get("plan"))
      : searchParams.get("plan") === "B"
        ? "B"
        : "A";
  const setPlan = (value: string) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.set("plan", value);
        return next;
      },
      { replace: true },
    );

  function updateSighting(value: TowerSighting) {
    try {
      writeStored(towerSightingKey, value);
      setSighting(value);
      setSightingError(false);
      if (day.id === "dec-28" && searchParams.has("plan")) {
        setSearchParams(
          (current) => {
            const next = new URLSearchParams(current);
            next.delete("plan");
            return next;
          },
          { replace: true },
        );
      }
    } catch {
      setSightingError(true);
    }
  }

  function openTokyoMap(mode: TokyoPlaceMode) {
    setMapMode(mode);
    setTab("map");
  }
  const [note, setNote] = useState(() => {
    try {
      return readStored("note:" + day.id, "");
    } catch {
      return "";
    }
  });
  const [saved, setSaved] = useState("");
  const dayIndex = itinerary.indexOf(day);
  const photo = itineraryPhoto(day, lang);
  const items = day.items.filter((i) => !i.plan || i.plan === plan);
  const placeIds = [
    ...new Set(items.flatMap((i) => (i.placeId ? [i.placeId] : []))),
  ];
  const dayPlaces = tokyoDate ? undefined : dayMapPlaces(day, plan);
  const stay = day.accommodationId
    ? accommodationByPlace[day.accommodationId]
    : undefined;
  const linked = useLinkedExpenses([
    ...items.map((item) => stopExpenseTarget(day, item).id),
    ...(stay ? [stayExpenseId(stay)] : []),
  ]);
  return (
    <>
      <Link className="back-link" to="/itinerary">
        <ArrowLeft size={15} />
        {t("All days", "全部行程")}
      </Link>

      <section
        className="day-hero photo"
        style={{
          backgroundImage: `linear-gradient(0deg,rgba(17,35,43,.88),rgba(17,35,43,.12)),url(${photo.src})`,
          backgroundPosition: photo.coverPosition,
        }}
      >
        <div className="eyebrow">
          {t(`DAY ${dayIndex + 1}`, `第${dayIndex + 1}天`)} ·{" "}
          {dateLabel(day.date, lang)}
        </div>
        <h1>
          {lang === "en" ? day.area : areaNames[day.area]}{" "}
          <span>
            {[
              ...new Set([
                lang === "zh" ? day.area : areaNames[day.area],
                ...day.nameJa.split(" · "),
              ]),
            ].join(" · ")}
          </span>
        </h1>
        <p>
          {day.name[lang]} · {day.summary[lang]}
        </p>
      </section>
      <div className="day-meta day-overview">
        <div className="day-meta-details">
          <span>
            <CalendarDays size={16} />
            {dateLabel(day.date, lang, { month: "long", day: "numeric" })}
          </span>
          {tokyoDate && (
            <span className="tokyo-day-time">
              JST · {t("3 adults", "3 位成人")}
            </span>
          )}
          {day.accommodationId && (
            <Link
              className="stay-meta-link"
              to={`/accommodation/${day.accommodationId}`}
            >
              <BedDouble size={17} />
              {lang === "en"
                ? places[day.accommodationId].nameEn
                : places[day.accommodationId].nameZh}
              <ChevronRight size={14} />
            </Link>
          )}
          {day.items.some((item) => item.plan) && (
            <div className="plan-switch">
              {["A", "B"].map((p) => (
                <button
                  key={p}
                  aria-pressed={plan === p}
                  className={plan === p ? "active" : ""}
                  onClick={() => setPlan(p)}
                >
                  {t("Plan", "方案")} {p}
                </button>
              ))}
            </div>
          )}
        </div>
        <nav
          className="day-pagination day-pagination-top"
          aria-label={t("Day navigation", "日期导航")}
        >
          {dayIndex > 0 ? (
            <Link to={"/itinerary/" + itinerary[dayIndex - 1].id}>
              <ArrowLeft size={16} />
              {t("Previous day", "前一天")}
            </Link>
          ) : (
            <span />
          )}
          {dayIndex < itinerary.length - 1 && (
            <Link to={"/itinerary/" + itinerary[dayIndex + 1].id}>
              {t("Next day", "后一天")}
              <ArrowRight size={16} />
            </Link>
          )}
        </nav>
      </div>
      {(day.id === "dec-25" || day.id === "dec-28") && (
        <div className="soft-panel tower-panel">
          <TokyoTowerSighting
            value={sighting}
            onChange={updateSighting}
            error={sightingError}
          />
          {day.id === "dec-28" && (
            <p>
              {plan === "A"
                ? t(
                    "Plan A · Ginza and Marunouchi, or a Shinjuku evening",
                    "方案 A · 银座与丸之内，或新宿夜游",
                  )
                : t(
                    "Plan B · Shiba Park, Akabanebashi and Tokyo Tower",
                    "方案 B · 芝公园、赤羽桥与东京铁塔",
                  )}
            </p>
          )}
          {day.id === "dec-25" && (
            <p>
              {t(
                "The official calendar shows a Christmas light-up tonight. Your sighting sets the suggested evening plan for 28 December.",
                "官方日历显示当晚有圣诞特别灯光。实际观赏结果将用于推荐 12 月 28 日的晚间方案。",
              )}
            </p>
          )}
        </div>
      )}
      <Tabs
        value={tab}
        onChange={(value) => {
          if (tokyoDate && value === "map") setMapMode("all");
          setTab(value);
        }}
        items={[
          tokyoDate
            ? ["timeline", "Main Itinerary", "主要行程"]
            : ["timeline", "Timeline", "时间线"],
          tokyoDate
            ? ["map", "Nearby Places & Map", "附近地点与地图"]
            : ["map", "Map", "地图"],
          ["food", "Food", "美食"],
          ["notes", "Notes", "笔记"],
        ].map(([id, en, zh]) => ({ id, label: t(en, zh) }))}
      />
      <div className="day-body">
        {tab === "timeline" && (
          <div className="day-columns">
            <section className="timeline">
              {items.map((item) => {
                const Icon = {
                  train: TrainFront,
                  bus: Bus,
                  flight: Plane,
                  walk: Footprints,
                  food: Utensils,
                  stay: BedDouble,
                }[item.kind ?? "walk"];
                const place = item.placeId
                  ? (places[item.placeId] ?? tokyoPoiById[item.placeId])
                  : undefined;
                return (
                  <article
                    className={`timeline-item${item.emphasis ? ` tokyo-stop-${item.emphasis}` : ""}`}
                    key={item.id}
                  >
                    <div className="timeline-dot">
                      {place ? placeIds.indexOf(place.id) + 1 : <span />}
                    </div>
                    <time>
                      {item.timeLabel?.[lang] ??
                        item.time ??
                        t("Flexible", "灵活")}
                    </time>
                    <Icon
                      className="timeline-icon"
                      size={21}
                      strokeWidth={1.5}
                    />
                    <div className="timeline-content">
                      <h3>
                        <Link
                          className="stop-detail-link"
                          to={`/itinerary/${day.id}/stops/${item.id}?plan=${plan}`}
                        >
                          {item.title[lang]}
                          <ChevronRight size={16} />
                        </Link>
                      </h3>
                      {item.emphasis === "must-do" && (
                        <span className="tokyo-stop-label">
                          <Star size={14} aria-hidden="true" />
                          {t("Must-do · fixed time", "必去 · 固定时间")}
                        </span>
                      )}
                      {item.emphasis === "booking" && (
                        <span className="tokyo-priority priority-booking">
                          {t("Pending Booking", "待购票")}
                        </span>
                      )}
                      {place && <span className="ja">{place.nameJa}</span>}
                      {(item.summary ?? item.note) && (
                        <p>{(item.summary ?? item.note)![lang]}</p>
                      )}
                      {item.transport && item.kind !== "flight" && (
                        <div className="transport-detail">
                          <p>
                            {lang === "en"
                              ? places[item.transport.originId].nameEn
                              : places[item.transport.originId].nameZh}{" "}
                            →{" "}
                            {lang === "en"
                              ? places[item.transport.destinationId].nameEn
                              : places[item.transport.destinationId].nameZh}
                          </p>
                          <span>
                            {item.transport.duration} {item.transport.price}
                          </span>
                          {item.transport.confirmed && (
                            <span className="confirmed">
                              <Check size={13} />
                              {t("Confirmed", "已确认")} ·{" "}
                              {item.transport.passengers}{" "}
                              {t("passengers", "人")}
                            </span>
                          )}
                          {item.transport.confirmed ? (
                            <p className="map-help">
                              {t(
                                "Reserved shuttle · meeting instructions in details.",
                                "预约酒店接驳 · 集合指引见详情。",
                              )}
                            </p>
                          ) : (
                            <>
                              {["susukino", "ikebukuro"].some(
                                (id) =>
                                  places[id].mapReference &&
                                  [
                                    item.transport?.originId,
                                    item.transport?.destinationId,
                                  ].includes(id),
                              ) && (
                                <p className="map-help">
                                  {t(
                                    "Station reference only · see details for the final leg.",
                                    "车站参考点 · 最后一段路线见详情。",
                                  )}
                                </p>
                              )}
                              <a
                                className="text-link"
                                target="_blank"
                                rel="noreferrer"
                                href={directionsUrl(
                                  places[item.transport.originId],
                                  places[item.transport.destinationId],
                                  item.kind === "walk" ? "walking" : "transit",
                                )}
                              >
                                {t("Directions", "查看路线")}
                                <ArrowRight size={13} />
                              </a>
                            </>
                          )}
                        </div>
                      )}
                      {place && <MapsLink place={place} />}
                      {!linked.error && !linked.loading && (
                        <PaymentBadge
                          targetId={stopExpenseTarget(day, item).id}
                          expenses={linked.expenses}
                        />
                      )}
                    </div>
                  </article>
                );
              })}
              {!items.length && (
                <EmptyState
                  icon={<NotebookPen size={28} />}
                  title={t("A day to make your own", "留给自由探索的一天")}
                >
                  <p>{day.note?.[lang]}</p>
                </EmptyState>
              )}
            </section>
            <aside className="day-sidebar">
              <div className="soft-panel">
                <MapPin size={21} />
                <h3>{t("A little note for the day", "今日小贴士")}</h3>
                <p>
                  {day.note?.[lang] ??
                    t(
                      "Leave a little space between stops. The best moments are often the ones in between.",
                      "行程之间留一点空白，最美好的时刻常常就在路上。",
                    )}
                </p>
                <button
                  className="text-link"
                  onClick={() =>
                    tokyoDate ? openTokyoMap("all") : setTab("map")
                  }
                >
                  {t("See places on the map", "查看今日地点")}
                  <ArrowRight size={15} />
                </button>
                {tokyoDate && day.id !== "dec-29" && (
                  <button
                    className="text-link tokyo-optional-link"
                    onClick={() => openTokyoMap("optional")}
                  >
                    {t("Browse optional places", "查看顺路可选地点")}{" "}
                    <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </aside>
          </div>
        )}
        {tab === "map" &&
          (tokyoDate ? (
            <TokyoExplorer day={tokyoDate} plan={plan} initialMode={mapMode} />
          ) : (
            <PlaceMap places={dayPlaces ?? []} />
          ))}
        {tab === "food" && <FoodCards area={day.area} />}{" "}
        {tab === "notes" && (
          <section className="notes-editor">
            <h2>{t("Little things to remember", "记下旅行的小事")}</h2>
            {day.note && <p>{day.note[lang]}</p>}
            <label htmlFor="day-notes">
              {t("Your notes for this day", "今日笔记")}
            </label>
            <textarea
              id="day-notes"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setSaved("");
              }}
              placeholder={t(
                "A meeting point, a café, something to remember…",
                "集合地点、咖啡馆，或值得记住的小事……",
              )}
            />
            <button
              className="button primary"
              onClick={() => {
                try {
                  writeStored("note:" + day.id, note);
                  setSaved(t("Saved on this device", "已保存在此设备"));
                } catch {
                  setSaved(
                    t(
                      "Could not save. Please check browser storage.",
                      "保存失败，请检查浏览器存储。",
                    ),
                  );
                }
              }}
            >
              {t("Save note", "保存笔记")}
            </button>
            <span role="status" className="save-status">
              {saved}
            </span>
          </section>
        )}
      </div>
      <nav
        className="day-pagination"
        aria-label={t("Day navigation at bottom", "底部日期导航")}
      >
        {dayIndex > 0 ? (
          <Link to={"/itinerary/" + itinerary[dayIndex - 1].id}>
            <ArrowLeft size={16} />
            {t("Previous day", "前一天")}
          </Link>
        ) : (
          <span />
        )}
        {dayIndex < itinerary.length - 1 && (
          <Link to={"/itinerary/" + itinerary[dayIndex + 1].id}>
            {t("Next day", "后一天")}
            <ArrowRight size={16} />
          </Link>
        )}
      </nav>
    </>
  );
}
