export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  profilePicture?: string;
  role: UserRole;
  isEmailVerified: boolean;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  teams?: TeamMembership[];
}

export type UserRole = 'SUPER_ADMIN' | 'TEAM_OWNER' | 'TEAM_ADMIN' | 'CAPTAIN' | 'PLAYER';
export type TeamRole = 'OWNER' | 'ADMIN' | 'CAPTAIN' | 'VICE_CAPTAIN' | 'PLAYER';
export type PlayerStatus = 'ACTIVE' | 'INACTIVE' | 'INJURED';
export type MatchStatus = 'SCHEDULED' | 'LIVE' | 'COMPLETED' | 'CANCELLED' | 'ABANDONED' | 'POSTPONED';
export type TossDecision = 'BAT' | 'BOWL' | null;
export type ExpenseCategory = 'BAT' | 'BALL' | 'JERSEY' | 'GROUND_FEE' | 'TOURNAMENT_FEE' | 'TRANSPORT' | 'REFRESHMENTS' | 'MISCELLANEOUS';
export type PaymentStatus = 'PAID' | 'PARTIAL' | 'PENDING';
export type NotificationType = 'UPCOMING_MATCH' | 'FUND_DUE_REMINDER' | 'PAYMENT_RECEIVED' | 'EXPENSE_ADDED' | 'NEW_MATCH' | 'NEW_PLAYER' | 'MATCH_RESULT' | 'GENERAL';

export interface TeamMembership {
  id: string;
  teamId: string;
  role: TeamRole;
  joinedAt: string;
  team?: Team;
}

export interface Team {
  id: string;
  name: string;
  logo?: string;
  description?: string;
  homeGround?: string;
  city?: string;
  state?: string;
  contactNumber?: string;
  ownerId: string;
  captainId?: string;
  viceCaptainId?: string;
  isActive: boolean;
  createdAt: string;
  owner?: User;
  captain?: User;
  viceCaptain?: User;
  members?: TeamMember[];
  _count?: {
    players: number;
    members: number;
    matches: number;
    expenses: number;
  };
}

export interface TeamMember {
  id: string;
  userId: string;
  teamId: string;
  role: TeamRole;
  joinedAt: string;
  user: User;
}

export interface Player {
  id: string;
  teamId: string;
  name: string;
  profilePicture?: string;
  mobileNumber?: string;
  email?: string;
  dateOfBirth?: string;
  age?: number;
  jerseyNumber?: number;
  role?: string;
  battingStyle?: string;
  bowlingStyle?: string;
  primarySkill?: string;
  secondarySkill?: string;
  status: PlayerStatus;
  matches: number;
  runs: number;
  highestScore: number;
  average: number;
  strikeRate: number;
  wickets: number;
  economy: number;
  bestBowling?: string;
  fours: number;
  sixes: number;
  catches: number;
  stumpings: number;
  manOfTheMatch: number;
}

export interface Match {
  id: string;
  teamId: string;
  opponentTeam: string;
  matchDate: string;
  matchTime?: string;
  ground?: string;
  tournament?: string;
  overs: number;
  tossWinner?: string;
  tossDecision?: TossDecision;
  status: MatchStatus;
  winner?: string;
  teamScore?: number;
  opponentScore?: number;
  teamWickets?: number;
  opponentWickets?: number;
  resultMargin?: string;
  isDraw: boolean;
  isAbandoned: boolean;
  notes?: string;
  playerStats?: MatchPlayerStat[];
}

export interface MatchPlayerStat {
  id: string;
  matchId: string;
  playerId: string;
  teamId: string;
  runsScored: number;
  ballsPlayed: number;
  fours: number;
  sixes: number;
  isOut: boolean;
  dismissalType?: string;
  oversBowled: number;
  maidens: number;
  runsGiven: number;
  wicketsTaken: number;
  wicketsText?: string;
  catches: number;
  stumpings: number;
  runOuts: number;
  isManOfTheMatch: boolean;
  player?: Player;
  match?: Match;
}

export interface FundRecord {
  id: string;
  teamId: string;
  month: number;
  year: number;
  amount: number;
  dueDate?: string;
  payments: Payment[];
}

export interface Payment {
  id: string;
  fundRecordId: string;
  userId: string;
  amount: number;
  status: PaymentStatus;
  paidAt?: string;
  paidBy?: string;
  transactionId?: string;
  notes?: string;
  user?: User;
}

export interface Expense {
  id: string;
  teamId: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
  description?: string;
  receiptImage?: string;
  addedBy?: User;
}

export interface Notification {
  id: string;
  teamId: string;
  userId?: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}
