const publicOrigin = "https://japan2026.jinkystudio.com";
const itineraryPath = /^\/itinerary(?:\/dec-\d{2}(?:\/stops\/[a-z0-9-]+)?)?\/?$/;

export function itineraryShareUrl(pathname: string, search: string): string | null {
  if (!itineraryPath.test(pathname)) return null;
  const url = new URL(pathname, publicOrigin);
  const plan = new URLSearchParams(search).get("plan");
  if (pathname !== "/itinerary" && pathname !== "/itinerary/" &&
      (plan === "A" || plan === "B")) url.searchParams.set("plan", plan);
  return url.href;
}
