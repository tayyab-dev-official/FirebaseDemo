import { useEffect, useState } from "react";

export default function useLocation() {
  const [location, setLocation] = useState<string>("Loading...");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getGeoLocation() {
      if (!navigator.geolocation) {
        setError("Geolocation not supported");
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

            if (!GOOGLE_API_KEY) {
              setError("API key not configured");
              setLoading(false);
              return;
            }

            const { latitude, longitude } = position.coords;

            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.status === "OK" && data.results?.length > 0) {
              setLocation(data.results[0].formatted_address);
              setError(null);
            } else {
              setLocation("Location unavailable");
              setError(null);
            }
          } catch {
            setError("Failed to fetch location");
          } finally {
            setLoading(false);
          }
        },
        (geoError) => {
          let errorMessage = "Unable to get location";

          if (geoError.code === 1) errorMessage = "Location permission denied";
          else if (geoError.code === 2) errorMessage = "Position unavailable";
          else if (geoError.code === 3) errorMessage = "Request timeout";

          setError(errorMessage);
          setLoading(false);
        }
      );
    }

    getGeoLocation();
  }, []);

  return { location, error, loading };
}
