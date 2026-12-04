export type MatchStatus = "LIVE" | "HT" | "FT" | "UPCOMING";

export interface Team {
  id: string;
  name: string;
  short: string;
  color: string;
}

export interface Match {
  id: string;
  competition: string;
  home: Team;
  away: Team;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  minute?: number;
  kickoff: string; // ISO date string
  venue: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: "Transfers" | "Match Reviews" | "Previews" | "Features";
  author: string;
  publishedAt: string; // ISO date string
  readTime: number; // minutes
  featured?: boolean;
  trending?: boolean;
}