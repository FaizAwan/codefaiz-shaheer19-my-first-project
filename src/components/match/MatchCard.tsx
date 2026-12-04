import type { Match } from "../../types";
import { formatDate, formatTime } from "../../utils/format";
import TeamBadge from "../common/TeamBadge";

interface MatchCardProps {
  match: Match;
}

function statusLabel(match: Match): string {
  if (match.status === "LIVE") return `LIVE ${match.minute ?? ""}'`;
  if (match.status === "HT") return "HT";
  if (match.status === "FT") return "FT";
  return formatTime(match.kickoff);
}

export default function MatchCard({ match }: MatchCardProps) {
  const isLive = match.status === "LIVE";

  return (
    <article className="match-card glass">
      <div className="match-comp">
        <span>{match.competition}</span>
        <span className={`status-pill status-${match.status.toLowerCase()}`}>
          {statusLabel(match)}
        </span>
      </div>

      <div className="match-teams">
        <div className="match-team">
          <TeamBadge team={match.home} />
          <span>{match.home.name}</span>
          <strong className="score">{match.homeScore ?? "-"}</strong>
        </div>
        <div className="match-team">
          <TeamBadge team={match.away} />
          <span>{match.away.name}</span>
          <strong className="score">{match.awayScore ?? "-"}</strong>
        </div>
      </div>

      <div className="match-foot">
        <span>{formatDate(match.kickoff)}</span>
        <span>{match.venue}</span>
      </div>
      {isLive && <span className="live-dot" aria-hidden="true" />}
    </article>
  );
}