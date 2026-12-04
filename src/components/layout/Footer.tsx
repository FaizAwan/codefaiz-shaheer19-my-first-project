import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand">
            <span className="brand-mark">FH</span>
            <span className="brand-text">
              FOOTBALL HUB
              <small>THE WORLD OF FOOTBALL</small>
            </span>
          </Link>
          <p className="muted footer-tagline">
            Live scores, fixtures, news and the stories behind the beautiful game.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/live">Live Scores</Link>
        </div>
        <div>
          <h4>Coverage</h4>
          <span className="muted">Premier League</span>
          <span className="muted">La Liga</span>
          <span className="muted">Champions League</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; {year} FOOTBALL HUB. All rights reserved.</span>
      </div>
    </footer>
  );
}