import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { bookingPortals, confirmationHref } from "../data/bookingLinks";
import { supabase } from "../services/supabase";
import { useAuth } from "./AuthContext";
import { useApp } from "./AppContext";

export function BookingLinks({ bookingKey }: { bookingKey: string }) {
  const { session, member, loading, error } = useAuth();
  const { t } = useApp();
  const portal = Object.hasOwn(bookingPortals, bookingKey)
    ? bookingPortals[bookingKey]
    : undefined;
  const uid = member && session && !loading && !error ? session.user.id : null;
  const [result, setResult] = useState<{
    uid: string;
    key: string;
    id: string;
  } | null>(null);

  useEffect(() => {
    setResult(null);
    if (!uid || !portal || !supabase) return;
    let active = true;
    const request = new AbortController();
    void supabase
      .from("trip_private_booking_confirmations")
      .select("gmail_message_id")
      .eq("booking_key", bookingKey)
      .abortSignal(request.signal)
      .maybeSingle()
      .then(
        ({ data, error }) => {
          if (active && !error && data)
            setResult({ uid, key: bookingKey, id: data.gmail_message_id });
        },
        () => {},
      );
    return () => {
      active = false;
      request.abort();
    };
  }, [uid, bookingKey, portal]);

  if (!portal || !uid) return null;
  const gmail =
    result?.uid === uid && result.key === bookingKey
      ? confirmationHref(result.id)
      : null;
  return (
    <section
      className="booking-link-panel"
      aria-label={t("Booking links", "查看预订")}
    >
      <span className="eyebrow">{t("VIEW BOOKING", "查看预订")}</span>
      <div className="restaurant-links">
        <a
          href={portal.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          {portal.name} ·{" "}
          {portal.kind === "account"
            ? t("official booking account", "官方订单入口")
            : t("official provider", "官方订位说明")}
          <ArrowUpRight size={14} aria-hidden />
        </a>
        {gmail && (
          <a
            href={gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {t("My confirmation · Gmail", "我的确认邮件 · Gmail")}
            <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
      </div>
      <p className="muted small-copy">
        {t(
          "The provider may require the original booking account. These links do not create or change a reservation.",
          "平台可能要求使用原预订账号登录。打开链接不会新订或更改预订。",
        )}
      </p>
    </section>
  );
}
