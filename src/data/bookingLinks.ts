type BookingPortal = {
  name: string;
  url: string;
  kind: "account" | "provider";
};
const portal = (
  name: string,
  url: string,
  kind: BookingPortal["kind"] = "account",
): BookingPortal => ({ name, url, kind });

// Only public, generic provider URLs belong here. Never add a voucher, manage-order
// token, booking reference, or Gmail deep link to the client bundle.
const airbnb = portal("Airbnb Trips", "https://www.airbnb.com/trips");
const east = portal("China Eastern", "https://global.ceair.com/", "provider");
const shuttle = portal(
  "Hanamomiji",
  "https://shikanoyu.co.jp/en/hanamomiji/access/",
  "provider",
);

export const bookingPortals: Readonly<Partial<Record<string, BookingPortal>>> =
  {
    "stay:gracery": portal(
      "Booking.com",
      "https://www.booking.com/signin.html",
    ),
    "stay:hanamomiji": portal(
      "Hanamomiji",
      "https://shikanoyu.co.jp/en/hanamomiji/",
      "provider",
    ),
    "stay:susukino": airbnb,
    "stay:ikebukuro": airbnb,
    "flight:pvg-cts": portal("Spring Airlines", "https://en.ch.com/flights/"),
    "flight:cts-nrt": portal(
      "Jetstar",
      "https://www.jetstar.com/jp/en/help/contact-numbers",
      "provider",
    ),
    "flight:nrt-pvg": east,
    "flight:pvg-wnz": east,
    "stop:dec-20/shuttle": shuttle,
    "stop:dec-21/shuttle": shuttle,
    "stop:dec-21/dinner": portal(
      "Tabelog",
      "https://yoyaku.tabelog.com/yoyaku/tabelog_mypage/index",
    ),
    "stop:dec-23/depart": portal(
      "Klook",
      "https://www.klook.com/en-NZ/bookings/",
    ),
    "stop:dec-23/dinner": portal(
      "Hot Pepper",
      "https://www.hotpepper.jp/strJ003957000/",
      "provider",
    ),
    "stop:dec-24/dinner": portal(
      "Hot Pepper",
      "https://www.hotpepper.jp/yoyaku/guide/real/",
      "provider",
    ),
    "stop:dec-25/futago-dinner": portal(
      "Toreta",
      "https://reserve.toretaasia.com/futago-roppongi",
      "provider",
    ),
    "stop:dec-27/pit-inn": portal(
      "Pit Inn",
      "https://pit-inn.com/artist_live_info/261227yoruotomo/",
      "provider",
    ),
    "stop:dec-28/dinner-and-pack": portal(
      "Ikyu",
      "https://my.ikyu.com/login/confirm/restaurant/",
    ),
  };

export function confirmationHref(messageId: string | null): string | null {
  return messageId && /^[a-f0-9]{16,32}$/.test(messageId)
    ? "https://mail.google.com/mail/u/0/#all/" + messageId
    : null;
}
