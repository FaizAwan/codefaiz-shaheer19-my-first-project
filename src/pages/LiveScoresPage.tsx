import { useEffect, useState } from "react";
import SectionHeader from "../components/common/SectionHeader";
import ErrorState from "../components/common/ErrorState";
import Skeleton from "../components/common/Skeleton";

/*
  LIVE SCORES
  Scores come only from a real football data API. Nothing is generated.
  The API key is read from the build environment (VITE_FOOTBALL_API_KEY).
  Stage 3 moves the key server-side behind the backend so it is never exposed in the browser.
*/

const API_KEY = import.meta.env.VITE_FOOTBALL_API_KEY as string | undefined;

export default function LiveScoresPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (!API_KEY) return;
    // Stage 3 will fetch matches from the backend here.
    setLoading(true);
    setError(null);
    const timer = setTimeout(() => {
      setLoading(false);
      setError("Live data service is not reachable yet. Connect the backend to load scores.");
    }, 600);
    return () => clearTimeout(timer);
  }, [retryKey]);

  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader eyebrow="Real-time" title="Live Scores" />

        {!API_KEY ? (
          <div className="state glass">
            <h3>Live data is not configured</h3>
            <p className="muted">
              To show real scores, add a football data API key as <code>VITE_FOOTBALL_API_KEY</code> in your
              environment. No scores are shown until a real data source is connected.
            </p>
          </div>
        ) : loading ? (
          <Skeleton lines={4} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => setRetryKey((k) => k + 1)} />
        ) : (
          <div className="state glass">
            <p className="muted">No matches to display right now.</p>
          </div>
        )}
      </div>
    </section>
  );
}