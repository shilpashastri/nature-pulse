import { Category, GeofenceZone, Sighting } from "@/types";

export const CATEGORY_META: Record<
  Category,
  { emoji: string; label: string; color: string; viewMode: "wildlife" | "community" | "both"; region?: string }
> = {
  // ── Original ──────────────────────────────────────
  whale: {
    emoji: "🐳",
    label: "Whale",
    color: "#00f5ff",
    viewMode: "wildlife",
  },
  owl: {
    emoji: "🦉",
    label: "Owl",
    color: "#a78bfa",
    viewMode: "wildlife",
  },
  street_dog: {
    emoji: "🐕",
    label: "Street Dog",
    color: "#fb923c",
    viewMode: "community",
  },
  bird: {
    emoji: "🐦",
    label: "Bird",
    color: "#34d399",
    viewMode: "wildlife",
  },
  aurora: {
    emoji: "🌌",
    label: "Aurora",
    color: "#e879f9",
    viewMode: "both",
  },
  // ── Common US sightings ───────────────────────────
  deer: {
    emoji: "🦌",
    label: "Deer",
    color: "#d97706",
    viewMode: "wildlife",
    region: "US",
  },
  bear: {
    emoji: "🐻",
    label: "Bear",
    color: "#92400e",
    viewMode: "wildlife",
    region: "US",
  },
  eagle: {
    emoji: "🦅",
    label: "Eagle",
    color: "#f59e0b",
    viewMode: "wildlife",
    region: "US",
  },
  fox: {
    emoji: "🦊",
    label: "Fox",
    color: "#ea580c",
    viewMode: "wildlife",
    region: "US",
  },
  alligator: {
    emoji: "🐊",
    label: "Alligator",
    color: "#4d7c0f",
    viewMode: "wildlife",
    region: "US",
  },
  bison: {
    emoji: "🦬",
    label: "Bison",
    color: "#78350f",
    viewMode: "wildlife",
    region: "US",
  },
  coyote: {
    emoji: "🐺",
    label: "Coyote",
    color: "#b45309",
    viewMode: "wildlife",
    region: "US",
  },
  // ── Common India sightings ────────────────────────
  elephant: {
    emoji: "🐘",
    label: "Elephant",
    color: "#6b7280",
    viewMode: "wildlife",
    region: "India",
  },
  tiger: {
    emoji: "🐅",
    label: "Tiger",
    color: "#f97316",
    viewMode: "wildlife",
    region: "India",
  },
  monkey: {
    emoji: "🐒",
    label: "Monkey",
    color: "#ca8a04",
    viewMode: "wildlife",
    region: "India",
  },
  peacock: {
    emoji: "🦚",
    label: "Peacock",
    color: "#0d9488",
    viewMode: "wildlife",
    region: "India",
  },
  leopard: {
    emoji: "🐆",
    label: "Leopard",
    color: "#c2830a",
    viewMode: "wildlife",
    region: "India",
  },
  rhino: {
    emoji: "🦏",
    label: "Rhino",
    color: "#57534e",
    viewMode: "wildlife",
    region: "India",
  },
  cobra: {
    emoji: "🐍",
    label: "Cobra",
    color: "#16a34a",
    viewMode: "wildlife",
    region: "India",
  },
};

export const GEOFENCE_ZONES: GeofenceZone[] = [
  {
    id: "puget-sound",
    name: "Puget Sound, Seattle",
    coordinates: [
      [
        [-122.45, 47.5],
        [-122.35, 47.5],
        [-122.35, 47.7],
        [-122.45, 47.7],
        [-122.45, 47.5],
      ],
    ],
  },
  {
    id: "golden-gate",
    name: "Golden Gate, SF",
    coordinates: [
      [
        [-122.52, 37.76],
        [-122.45, 37.76],
        [-122.45, 37.78],
        [-122.52, 37.78],
        [-122.52, 37.76],
      ],
    ],
  },
  {
    id: "mumbai-coast",
    name: "Mumbai Coast",
    coordinates: [
      [
        [72.78, 18.9],
        [72.85, 18.9],
        [72.85, 19.1],
        [72.78, 19.1],
        [72.78, 18.9],
      ],
    ],
  },
];

function minsAgo(mins: number): Date {
  return new Date(Date.now() - mins * 60 * 1000);
}

export const MOCK_SIGHTINGS: Sighting[] = [
  // Seattle (5)
  {
    id: "s1",
    category: "whale",
    lat: 47.612,
    lng: -122.401,
    timestamp: minsAgo(5),
    description: "Orca pod surfacing near the ferry lane!",
    location: "Puget Sound, Seattle",
    reporter: "marina_watcher",
  },
  {
    id: "s2",
    category: "owl",
    lat: 47.655,
    lng: -122.319,
    timestamp: minsAgo(18),
    description: "Great Horned Owl perched on a cedar, silent and majestic.",
    location: "Capitol Hill, Seattle",
    reporter: "nocturnal_eyes",
  },
  {
    id: "s3",
    category: "bird",
    lat: 47.625,
    lng: -122.358,
    timestamp: minsAgo(32),
    description: "Flock of Cedar Waxwings feeding on berries.",
    location: "Queen Anne, Seattle",
    reporter: "birdsong_k",
  },
  {
    id: "s4",
    category: "aurora",
    lat: 47.648,
    lng: -122.347,
    timestamp: minsAgo(47),
    description: "Faint Kp5 aurora visible on the horizon — breathtaking!",
    location: "Volunteer Park, Seattle",
    reporter: "skygazer_pnw",
  },
  {
    id: "s5",
    category: "street_dog",
    lat: 47.602,
    lng: -122.334,
    timestamp: minsAgo(62),
    description: "Friendly brown lab wandering without a collar, needs care.",
    location: "SoDo, Seattle",
    reporter: "pawswatch",
  },
  // Mumbai (3)
  {
    id: "m1",
    category: "bird",
    lat: 18.96,
    lng: 72.82,
    timestamp: minsAgo(8),
    description: "Flock of flamingos spotted near the mudflats!",
    location: "Sewri, Mumbai",
    reporter: "flamingo_tracker",
  },
  {
    id: "m2",
    category: "street_dog",
    lat: 18.93,
    lng: 72.83,
    timestamp: minsAgo(25),
    description: "Pack of 4 dogs near the fish market, being fed by locals.",
    location: "Colaba, Mumbai",
    reporter: "stray_saviors",
  },
  {
    id: "m3",
    category: "whale",
    lat: 18.99,
    lng: 72.8,
    timestamp: minsAgo(91),
    description: "Possible whale shark sighting off the coast — unverified.",
    location: "Arabian Sea Coast, Mumbai",
    reporter: "ocean_scouts_in",
  },
];

export function timeAgo(date: Date): string {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
