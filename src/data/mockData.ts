import type { Match, NewsArticle, Team } from "../types";

/*
  Local sample data used until the backend (Stage 3) is connected.
  Results and fixtures here are placeholders for layout only.
  Live scores are NEVER generated: see LiveScoresPage, which only
  shows data returned by the real football API when it is configured.
*/

const t = (id: string, name: string, short: string, color: string): Team => ({
  id,
  name,
  short,
  color,
});

export const teams = {
  rma: t("rma", "Real Madrid", "RMA", "#f5f5f5"),
  fcb: t("fcb", "Barcelona", "FCB", "#a50044"),
  mci: t("mci", "Manchester City", "MCI", "#6cabdd"),
  mun: t("mun", "Manchester United", "MUN", "#da291c"),
  liv: t("liv", "Liverpool", "LIV", "#c8102e"),
  ars: t("ars", "Arsenal", "ARS", "#ef0107"),
  bay: t("bay", "Bayern Munich", "BAY", "#dc052d"),
  psg: t("psg", "PSG", "PSG", "#004170"),
};

export const latestResults: Match[] = [
  {
    id: "r1",
    competition: "Premier League",
    home: teams.mci,
    away: teams.ars,
    homeScore: 2,
    awayScore: 1,
    status: "FT",
    kickoff: "2025-03-08T16:30:00Z",
    venue: "Etihad Stadium",
  },
  {
    id: "r2",
    competition: "La Liga",
    home: teams.fcb,
    away: teams.rma,
    homeScore: 1,
    awayScore: 1,
    status: "FT",
    kickoff: "2025-03-09T20:00:00Z",
    venue: "Spotify Camp Nou",
  },
  {
    id: "r3",
    competition: "UEFA Champions League",
    home: teams.bay,
    away: teams.psg,
    homeScore: 3,
    awayScore: 0,
    status: "FT",
    kickoff: "2025-03-11T19:00:00Z",
    venue: "Allianz Arena",
  },
];

export const upcomingFixtures: Match[] = [
  {
    id: "u1",
    competition: "Premier League",
    home: teams.liv,
    away: teams.mun,
    homeScore: null,
    awayScore: null,
    status: "UPCOMING",
    kickoff: "2025-03-16T15:00:00Z",
    venue: "Anfield",
  },
  {
    id: "u2",
    competition: "Serie A",
    home: teams.mun,
    away: teams.mci,
    homeScore: null,
    awayScore: null,
    status: "UPCOMING",
    kickoff: "2025-03-18T18:45:00Z",
    venue: "Old Trafford",
  },
  {
    id: "u3",
    competition: "Ligue 1",
    home: teams.psg,
    away: teams.bay,
    homeScore: null,
    awayScore: null,
    status: "UPCOMING",
    kickoff: "2025-03-19T20:00:00Z",
    venue: "Parc des Princes",
  },
];

export const featuredNews: NewsArticle = {
  id: "n1",
  title: "Inside the title race: how the top clubs are built for the final stretch",
  excerpt:
    "Squad depth, injury management and tactical flexibility are deciding the league battles across Europe. We break down what separates the contenders.",
  category: "Features",
  author: "FOOTBALL HUB Desk",
  publishedAt: "2025-03-12T09:00:00Z",
  readTime: 7,
  featured: true,
};

export const news: NewsArticle[] = [
  {
    id: "n2",
    title: "Transfer window preview: the names every club is chasing",
    excerpt: "Scouts are tracking a new generation of forwards and midfielders ahead of the summer.",
    category: "Transfers",
    author: "Transfers Team",
    publishedAt: "2025-03-11T14:00:00Z",
    readTime: 4,
    trending: true,
  },
  {
    id: "n3",
    title: "Match review: Bayern's pressing game leaves PSG chasing shadows",
    excerpt: "A high-intensity first half set the tone as Bayern controlled possession from kickoff.",
    category: "Match Reviews",
    author: "Tactics Desk",
    publishedAt: "2025-03-11T22:30:00Z",
    readTime: 5,
    trending: true,
  },
  {
    id: "n4",
    title: "Preview: Liverpool vs Manchester United, what to expect at Anfield",
    excerpt: "Two sides in form meet in a fixture that could shape the top four race.",
    category: "Previews",
    author: "Matchday Desk",
    publishedAt: "2025-03-10T10:00:00Z",
    readTime: 3,
  },
  {
    id: "n5",
    title: "Derby day: the tactical battle that decided Manchester",
    excerpt: "Midfield control and set-piece detail proved decisive in a tight contest.",
    category: "Match Reviews",
    author: "Tactics Desk",
    publishedAt: "2025-03-08T18:20:00Z",
    readTime: 6,
    trending: true,
  },
];