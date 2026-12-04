import type { Team } from "../../types";

interface TeamBadgeProps {
  team: Team;
}

// Logos are rendered as a coloured crest with the short code,
// so the UI never depends on third-party image URLs.
export default function TeamBadge({ team }: TeamBadgeProps) {
  return (
    <span className="team-badge" style={{ borderColor: team.color }}>
      <span className="team-badge-code" style={{ color: team.color }}>
        {team.short}
      </span>
    </span>
  );
}