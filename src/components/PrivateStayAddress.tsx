import { useAuth } from "./AuthContext";
import { useApp } from "./AppContext";
import { useTripPlaces } from "./TripPlaces";
import { MapsLink } from "./UI";

export function PrivateStayAddress({ placeId }: { placeId: string }) {
  const { member, loading: authLoading, error: authError } = useAuth();
  const { t } = useApp();
  const { places, stays, loading, error } = useTripPlaces();
  if (
    !member ||
    authLoading ||
    authError ||
    !["susukino", "ikebukuro"].includes(placeId)
  )
    return null;
  const stay = stays.find((stay) => stay.placeId === placeId);
  return (
    <section className="stop-section private-stay-address">
      <span className="eyebrow">
        {t("TRAVEL MEMBERS ONLY", "仅旅行成员可见")}
      </span>
      <h2>{t("Your Airbnb address", "Airbnb 准确地址")}</h2>
      {stay ? (
        <>
          <p>{stay.address}</p>
          <MapsLink place={places[placeId]} />
          <p className="muted small-copy">
            {t(
              "The pin marks the building. Follow your booking's apartment details and the host's entry guide on arrival.",
              "地图定位到楼栋；抵达后请按预订中的房号及房东的入住指引进入。",
            )}
          </p>
        </>
      ) : (
        <p className="muted small-copy">
          {loading
            ? t("Loading the member-only address…", "正在读取成员专属地址…")
            : error
              ? t(
                  "The private address is unavailable. Reconnect and return to this page, or use your booking confirmation.",
                  "暂时无法读取私人地址，请联网后返回此页，或查看预订确认单。",
                )
              : t(
                  "The private address has not been added yet.",
                  "尚未添加私人地址。",
                )}
        </p>
      )}
    </section>
  );
}
