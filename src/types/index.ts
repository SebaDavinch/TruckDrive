import type { RecordModel } from 'pocketbase';

export interface PBRecord extends RecordModel {
  created: string;
  updated: string;
}

// ── Users ─────────────────────────────────────────────────────────────────────

export interface User extends PBRecord {
  username:  string;
  email:     string;
  avatar?:   string;
  level:     number;
  xp:        number;
  steam_id?: string;
  wot_id?:   string;
  verified:  boolean;
}

// ── Companies ─────────────────────────────────────────────────────────────────

export type GameType   = 'ets2' | 'ats' | 'both';
export type LeagueType = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

export interface Company extends PBRecord {
  name:        string;
  tag:         string;
  slug:        string;
  description: string;
  game:        GameType;
  region:      string;
  logo?:       string;
  banner?:     string;
  owner:       string;
  league:      LeagueType;
  km_total:    number;
  km_season:   number;
  rating:      number;
  open_hiring: boolean;
  public:      boolean;
  expand?: { owner?: User };
}

export type MemberRole   = 'owner' | 'manager' | 'driver' | 'trainee';
export type MemberStatus = 'driving' | 'online' | 'idle' | 'offline';

export interface CompanyMember extends PBRecord {
  company:      string;
  user:         string;
  role:         MemberRole;
  status:       MemberStatus;
  km_total:     number;
  km_season:    number;
  income:       number;
  trips:        number;
  rating:       number;
  joined_at:    string;
  current_city?: string;
  expand?: { user?: User; company?: Company };
}

// ── Trips ─────────────────────────────────────────────────────────────────────

export interface Trip extends PBRecord {
  user:         string;
  company?:     string;
  game:         GameType;
  cargo:        string;
  cargo_mass:   number;
  from_city:    string;
  from_country: string;
  to_city:      string;
  to_country:   string;
  distance:     number;
  income:       number;
  rating:       number;
  duration:     number;
  fuel_used:    number;
  fines:        number;
  expand?: { user?: User; company?: Company };
}

// ── Convoys ───────────────────────────────────────────────────────────────────

export type ConvoyStatus = 'waiting' | 'active' | 'finished';

export interface Convoy extends PBRecord {
  company:      string;
  title:        string;
  game:         GameType;
  from_city:    string;
  from_country: string;
  to_city:      string;
  to_country:   string;
  distance:     number;
  status:       ConvoyStatus;
  started_at?:  string;
  dlc_required: string[];
  expand?: { company?: Company };
}

export interface ConvoyMember extends PBRecord {
  convoy:        string;
  user:          string;
  status:        MemberStatus;
  speed:         number;
  fuel:          number;
  position_lat?: number;
  position_lng?: number;
  plate:         string;
  expand?: { user?: User };
}

// ── Market ────────────────────────────────────────────────────────────────────

export type UrgencyLevel = 'normal' | 'urgent' | 'express';

export interface JobContract extends PBRecord {
  cargo:        string;
  cargo_cat:    string;
  cargo_mass:   number;
  from_city:    string;
  from_country: string;
  to_city:      string;
  to_country:   string;
  distance:     number;
  payout:       number;
  rate_per_km:  number;
  urgency:      UrgencyLevel;
  game:         GameType;
  tags:         string[];
  dlc_required: string[];
  expires_at:   string;
  taken:        boolean;
}

// ── Events ────────────────────────────────────────────────────────────────────

export type EventKind = 'convoy' | 'race' | 'meetup' | 'charity' | 'seasonal';

export interface PlatformEvent extends PBRecord {
  title:        string;
  kind:         EventKind;
  game:         GameType;
  from_city:    string;
  from_country: string;
  to_city:      string;
  to_country:   string;
  distance:     number;
  date:         string;
  slots:        number;
  organizer:    string;
  published:    boolean;
  featured:     boolean;
  dlc_required: string[];
  expand?: { organizer?: User };
}

export interface EventParticipant extends PBRecord {
  event:  string;
  user:   string;
  expand?: { user?: User };
}

// ── Hiring ────────────────────────────────────────────────────────────────────

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected';

export interface HiringApplication extends PBRecord {
  company:   string;
  user:      string;
  message?:  string;
  status:    ApplicationStatus;
  dlc_owned: string[];
  expand?: { user?: User; company?: Company };
}

// ── Leaderboard ───────────────────────────────────────────────────────────────

export interface LeaderboardEntry {
  rank:      number;
  prev_rank: number;
  company:   Company;
  km_season: number;
  income:    number;
  rating:    number;
  trips:     number;
}

// ── Notifications ─────────────────────────────────────────────────────────────

export type NotifKind = 'trip_done' | 'application' | 'convoy_start' | 'league_up' | 'fine';

export interface Notification extends PBRecord {
  user:   string;
  kind:   NotifKind;
  title:  string;
  body:   string;
  read:   boolean;
  link?:  string;
}
