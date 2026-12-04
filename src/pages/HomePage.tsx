import { useEffect, useState } from "react";
import SectionHeader from "../components/common/SectionHeader";
import MatchCard from "../components/match/MatchCard";
import NewsCard from "../components/news/NewsCard";
import Skeleton from "../components/common/Skeleton";
import { featuredNews, latestResults, news, upcomingFixtures } from "../data/mockData";
import { Link } from "react-router-dom";

export default function HomePage() {
  // Simulated load so the loading state is visible; replaced by API calls in Stage 3.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const trending = news.filter((n) => n.trending);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-glow glow-1" />
          <div className="hero-glow glow-2" />
          <div className="hero-pitch" />
        </div>
        <div className="container hero-content">
          <span className="eyebrow reveal">Football news &middot; scores &middot; stats</span>
          <h1 className="hero-title reveal">
            THE WORLD OF <span className="text-gradient">FOOTBALL</span>
          </h1>
          <p className="hero-lead reveal">
            Every matchday, every league, every story. Follow the biggest clubs and the players who define the game.
          </p>
          <div className="hero-cta reveal">
            <Link to="/live" className="btn btn-primary">View live scores</Link>
            <a href="#news" className="btn btn-ghost">
              Read the news <span className="arrow">&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Featured news */}
      <section className="section" id="news">
        <div className="container">
          <SectionHeader eyebrow="Featured" title="Top Story" />
          {loading ? (
            <Skeleton lines={5} />
          ) : (
            <NewsCard article={featuredNews} large />
          )}
        </div>
      </section>

      {/* Results & fixtures */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Matchday"
            title="Latest Results"
            action={<Link to="/live" className="btn btn-ghost btn-sm">All scores &rarr;</Link>}
          />
          {loading ? (
            <Skeleton lines={4} />
          ) : (
            <div className="match-grid">
              {latestResults.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Coming up" title="Upcoming Fixtures" />
          {loading ? (
            <Skeleton lines={4} />
          ) : (
            <div className="match-grid">
              {upcomingFixtures.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader eyebrow="Right now" title="Trending Stories" />
          {loading ? (
            <Skeleton lines={4} />
          ) : (
            <div className="news-grid">
              {trending.map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}