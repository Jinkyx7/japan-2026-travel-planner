import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { places as publicPlaces } from "../data/places";
import { useAuth } from "./AuthContext";
import { requireSupabase } from "../services/supabase";
import { memberPlaces, type PrivateStayLocation } from "../lib/stayLocations";

const noStays: PrivateStayLocation[] = [];
const Context = createContext({
  places: publicPlaces,
  stays: noStays,
  loading: false,
  error: false,
});

export function TripPlacesProvider({ children }: { children: ReactNode }) {
  const { session, member, loading, error } = useAuth();
  const identity =
    session && member && !loading && !error
      ? `${session.user.id}:${session.user.email}`
      : "";
  const [online, setOnline] = useState(navigator.onLine);
  const [result, setResult] = useState<{
    identity: string;
    stays: PrivateStayLocation[];
    error: boolean;
  } | null>(null);
  useEffect(() => {
    const connected = () => setOnline(true);
    const disconnected = () => {
      setOnline(false);
      setResult(null);
    };
    window.addEventListener("online", connected);
    window.addEventListener("offline", disconnected);
    return () => {
      window.removeEventListener("online", connected);
      window.removeEventListener("offline", disconnected);
    };
  }, []);
  useEffect(() => {
    setResult(null);
    if (!identity || !online) return;
    let active = true;
    let request = 0;
    async function load() {
      const currentRequest = ++request;
      setResult(null);
      try {
        const { data, error } = await requireSupabase()
          .from("trip_stay_locations")
          .select(
            "place_id,target_id,address,latitude,longitude,google_place_id,verified_at",
          );
        if (error) throw error;
        if (active && currentRequest === request && navigator.onLine)
          setResult({
            identity,
            error: false,
            stays: (data ?? []).map((row) => ({
              placeId: row.place_id,
              targetId: row.target_id,
              address: row.address,
              coordinates: { lat: row.latitude, lng: row.longitude },
              googlePlaceId: row.google_place_id ?? undefined,
              verifiedAt: row.verified_at,
            })),
          });
      } catch {
        if (active && currentRequest === request)
          setResult({ identity, stays: [], error: true });
      }
    }
    void load();
    window.addEventListener("focus", load);
    return () => {
      active = false;
      request++;
      window.removeEventListener("focus", load);
    };
  }, [identity, online]);
  const current =
    online && identity && result?.identity === identity ? result : null;
  const stays = current && !current.error ? current.stays : noStays;
  const places = useMemo(() => memberPlaces(publicPlaces, stays), [stays]);
  return (
    <Context.Provider
      value={{
        places,
        stays,
        loading: !!identity && online && !current,
        error: !!identity && (!online || !!current?.error),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const useTripPlaces = () => useContext(Context);
