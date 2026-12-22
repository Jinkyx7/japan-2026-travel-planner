import { ItineraryShare } from "../components/ItineraryShare";
import { BookingLinks } from "../components/BookingLinks";
import { dinners, formatYen } from "../data/dining";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { useApp } from "../components/AppContext";
import { EmptyState, MapsLink, PlaceName } from "../components/UI";
import { itinerary } from "../data/itinerary";
import { useTripPlaces } from "../components/TripPlaces";
import { dateLabel } from "../lib/trip";
import { directionsUrl } from "../services/mapService";
import { accommodationByPlace } from "../data/accommodations";
import { flightById } from "../data/flights";
import { StayDetails, FlightCard } from "../components/BookingDetails";
import { stopPhoto } from "../data/stopPhoto";
import { tokyoPoiById } from "../data/tokyoCatalog";
import { LinkedPaymentDetails } from "../components/LinkedPayments";
import { stopExpenseTarget } from "../lib/expenseLinks";
export function StopDetail() {
  const { places } = useTripPlaces();
  const { dayId, itemId } = useParams();
  const [searchParams] = useSearchParams();
  const { t, lang } = useApp();
  const day = itinerary.find((d) => d.id === dayId);
  const item = day?.items.find((i) => i.id === itemId);
  if (!day || !item)
    return (
      <EmptyState title={t("Stop not found", "未找到行程地点")}>
        <Link to="/itinerary">{t("Back to itinerary", "返回行程")}</Link>
      </EmptyState>
    );
  const place = item.placeId
    ? (places[item.placeId] ?? tokyoPoiById[item.placeId])
    : undefined;
  const dinner = dinners[`${day.id}/${item.id}`];
  const transport = item.transport;
  const photo = stopPhoto(day, item);
  const expenseTarget = stopExpenseTarget(day, item);
  const stay = place && accommodationByPlace[place.id];
  return (
    <>
      <div className="itinerary-page-actions">
        <Link
          className="back-link"
          to={`/itinerary/${day.id}${searchParams.get("plan") === "B" || item.plan === "B" ? "?plan=B" : day.id === "dec-28" && (searchParams.get("plan") === "A" || item.plan === "A") ? "?plan=A" : ""}`}
        >
          <ArrowLeft size={16} />
          {t("Back to the day", "返回当天行程")}
        </Link>
        <ItineraryShare title={item.title[lang]} />
      </div>
      <header className="page-heading">
        <div>
          <div className="eyebrow">
            {t(
              `DAY ${itinerary.indexOf(day) + 1} · STOP DETAILS`,
              `第${itinerary.indexOf(day) + 1}天 · 行程详情`,
            )}
          </div>
          <h1>{item.title[lang]}</h1>
        </div>
      </header>
      <div className="stop-photo">
        <img src={photo.src} alt={photo.alt} />
        {photo.areaView && <span>{t("Area view", "周边景观")}</span>}
      </div>
      <div className="day-meta">
        <span>
          <CalendarDays size={17} />
          {dateLabel(day.date, lang)}
        </span>
        <span>
          {item.timeLabel?.[lang] ??
            item.time ??
            t("Flexible timing", "时间灵活安排")}
          {dinner && ` · ${t("JST", "日本时间")}`}
        </span>
      </div>
      <section className="stop-detail-panel">
        {place ? (
          <>
            <div className="stop-place-heading">
              {place.category === "hotel" ? (
                <BedDouble size={28} />
              ) : (
                <MapPin size={28} />
              )}
              <div>
                <span className="eyebrow">
                  {place.category === "hotel"
                    ? t("ACCOMMODATION", "住宿")
                    : t("THE PLACE", "地点")}
                </span>
                <PlaceName place={place} all />
              </div>
            </div>
            {place.notes && <p>{place.notes[lang]}</p>}
            {!item.transferSteps && stay && (
              <StayDetails stay={stay} showPayments={false} />
            )}
            <div className="restaurant-links">
              <MapsLink place={place} />
              {stay && expenseTarget.kind !== "stay" && (
                <Link
                  className="text-link"
                  to={`/accommodation/${stay.placeId}`}
                >
                  {t("View accommodation details", "查看住宿详情")}
                  <ArrowUpRight size={14} />
                </Link>
              )}
              {place.website && (
                <a
                  className="text-link"
                  href={place.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Website", "官网")}
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </>
        ) : (
          !dinner && (
            <p>
              {t(
                "The exact location has not been added yet.",
                "具体地点尚未添加。",
              )}
            </p>
          )
        )}
        {dinner && (
          <div className="stop-section">
            <span className="confirmed">
              {t("Reservation confirmed", "订位已确认")}
            </span>
            <h2>{dinner.course[lang]}</h2>
            <p>
              <strong>
                {dinner.perPerson === null
                  ? dinner.budget?.[lang]
                  : t(
                      `${formatYen(dinner.perPerson)} per person · ${formatYen(dinner.perPerson * dinner.guests)} for ${dinner.guests} guests`,
                      `${formatYen(dinner.perPerson)}／人 · ${dinner.guests} 人合计 ${formatYen(dinner.perPerson * dinner.guests)}`,
                    )}
              </strong>
            </p>
            <p>{dinner.terms[lang]}</p>
            <h3>
              {dinner.perPerson === null
                ? t("What you can order", "可以点什么")
                : t("What the course includes", "套餐包含什么")}
            </h3>
            <ul className="dinner-menu">
              {dinner.menu.map((dish) => (
                <li key={dish.en}>{dish[lang]}</li>
              ))}
            </ul>
            <p>
              {t(
                "The menu can change with seasonal supply.",
                "菜单可能根据当季供货调整。",
              )}
            </p>
            <p>{dinner.address}</p>
            <div className="restaurant-links">
              <a
                className="text-link"
                href={dinner.courseUrl}
                target="_blank"
                rel="noreferrer"
              >
                {dinner.perPerson === null
                  ? t("View the restaurant menu", "查看餐厅菜单与价格")
                  : t("View the original course menu", "查看套餐原文与价格")}
                <ArrowUpRight size={14} />
              </a>
              {!place && (
                <a
                  className="text-link"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dinner.mapQuery + " " + dinner.address)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Open Google Maps", "打开 Google 地图")}
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        )}
        <BookingLinks bookingKey={`stop:${day.id}/${item.id}`} />
        {item.relatedPlaceIds && (
          <div className="stop-section">
            <h2>{t("Along the way", "沿途地点")}</h2>
            {item.relatedPlaceIds.map((id) => (
              <div key={id} className="related-stop">
                <PlaceName place={places[id] ?? tokyoPoiById[id]} all />
                <MapsLink place={places[id] ?? tokyoPoiById[id]} />
              </div>
            ))}
          </div>
        )}
        {item.note && (
          <div className="stop-section">
            <h2>{t("The plan", "行程安排")}</h2>
            <p>{item.note[lang]}</p>
          </div>
        )}
        {item.flightId && flightById[item.flightId] && (
          <FlightCard flight={flightById[item.flightId]} />
        )}
        {item.transferSteps && (
          <div className="stop-section">
            <h2>{t("Step-by-step transfer", "交通步骤")}</h2>
            <ol className="transfer-steps">
              {item.transferSteps.map((step, index) => (
                <li key={index}>{step[lang]}</li>
              ))}
            </ol>
          </div>
        )}
        {!!item.transportSources?.length && (
          <div className="stop-section">
            <h2>{t("Maps & timetables", "地图与时刻表")}</h2>
            <div className="transfer-sources">
              {item.transportSources?.map((source) => (
                <a
                  key={source.url}
                  className="text-link"
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {source.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        )}
        {transport && !item.flightId && (
          <div className="stop-section">
            <h2>{t("Getting there", "交通安排")}</h2>
            <PlaceName place={places[transport.originId]} all />
            <p>↓</p>
            <PlaceName place={places[transport.destinationId]} all />
            <p>
              {transport.duration} {transport.price}
            </p>
            {transport.confirmed && (
              <p className="confirmed">
                {t("Confirmed", "已确认")} · {transport.passengers}{" "}
                {t("passengers", "人")}
              </p>
            )}
            {transport.confirmed ? (
              <p className="map-help">
                {t(
                  "Reserved hotel shuttle: follow the meeting instructions in your booking.",
                  "预约酒店接驳：请按预订中的集合指引乘车。",
                )}
              </p>
            ) : (
              <>
                {["susukino", "ikebukuro"].some(
                  (id) =>
                    places[id].mapReference &&
                    [transport.originId, transport.destinationId].includes(id),
                ) && (
                  <p className="map-help">
                    {t(
                      "Directions use Susukino / Ikebukuro Station as the public reference for your stay. Enter your private booking address for the final leg.",
                      "住宿导航以薄野站／池袋站为公开参考点；最后一段请填写预订中的准确地址。",
                    )}
                  </p>
                )}
                <a
                  className="text-link"
                  href={directionsUrl(
                    places[transport.originId],
                    places[transport.destinationId],
                    item.kind === "taxi"
                      ? "driving"
                      : item.kind === "walk"
                        ? "walking"
                        : "transit",
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Open directions", "查看路线")}
                  <ArrowUpRight size={14} />
                </a>
              </>
            )}
          </div>
        )}
        <LinkedPaymentDetails targetId={expenseTarget.id} />
      </section>
    </>
  );
}
