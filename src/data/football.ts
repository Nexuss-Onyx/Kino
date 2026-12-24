export type FootballNewsTab = 'for-you' | 'top-news' | 'my-club' | 'transfers';
export type FootballDayId = 'wed23' | 'yesterday' | 'today' | 'tomorrow' | 'sun27';
export type FootballTVFilter = 'all' | 'live' | 'highlights' | 'feed';
export type MatchStatus = 'live' | 'ft' | 'upcoming';

export interface ClubInfo {
  id: string;
  name: string;
  shortName: string;
  monogram: string;
  primary: string;
  secondary: string;
  accent: string;
  shape: 'shield' | 'circle' | 'hex' | 'badge';
}

export interface OverviewCardItem {
  id: string;
  kind: 'league' | 'match';
  title: string;
  subtitle: string;
  homeClubId?: string;
  awayClubId?: string;
  homeScore?: number;
  awayScore?: number;
  statusLabel: string;
  accent: string;
}

export interface FootballNewsItem {
  id: string;
  tabs: FootballNewsTab[];
  source: string;
  sourceCode: string;
  sourceColor: string;
  timeAgo: string;
  headline: string;
  excerpt: string;
  likes: number;
  comments: number;
  artTheme:
    | 'spotlight-20'
    | 'christmas-fixtures'
    | 'manager-brief'
    | 'haaland-duel'
    | 'barca-prospect'
    | 'roma-link'
    | 'vini-transfer'
    | 'tactical-press'
    | 'stadium-night'
    | 'derby-flare';
  homeClubId?: string;
  awayClubId?: string;
  featured?: boolean;
  readTime: string;
}

export interface MatchOdds {
  home: string;
  draw: string;
  away: string;
}

export interface FootballMatch {
  id: string;
  day: FootballDayId;
  leagueId: string;
  homeClubId: string;
  awayClubId: string;
  status: MatchStatus;
  minute?: string;
  kickoff?: string;
  homeScore?: number;
  awayScore?: number;
  venue: string;
  broadcastChannel?: string;
  odds: MatchOdds;
  possession?: [number, number];
  shotsOnTarget?: [number, number];
}

export interface FootballLeague {
  id: string;
  name: string;
  round: string;
  country: string;
  followed: boolean;
  actionLabel: 'See Table' | 'See Matchday';
  accent: string;
  monogram: string;
}

export interface LiveHeroEvent {
  id: string;
  homeClubId: string;
  awayClubId: string;
  homeScore?: number;
  awayScore?: number;
  competition: string;
  statusText: string;
  isLive: boolean;
  viewers: string;
  channelName: string;
  leftTint: string;
  rightTint: string;
  leftInk: string;
  rightInk: string;
  stadium: string;
  commentary: string;
}

export interface LiveChannel {
  id: string;
  name: string;
  code: string;
  nowPlaying: string;
  subtitle: string;
  isLive: boolean;
  viewers: string;
  accent: string;
  category: 'Matchday' | 'Sports TV' | 'Studio' | 'Regional' | 'Tactical' | 'Press';
  minuteLabel?: string;
}

export interface VideoComment {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
}

export interface FootballVideo {
  id: string;
  title: string;
  caption: string;
  channel: string;
  channelCode: string;
  channelColor: string;
  verified: boolean;
  duration: string;
  category: Exclude<FootballTVFilter, 'all'>;
  views: string;
  likes: number;
  commentsCount: number;
  sampleComments: VideoComment[];
  publishedAgo: string;
  artTheme: FootballNewsItem['artTheme'];
  orientation: 'portrait' | 'landscape';
  tag: string;
}

export const CLUBS: Record<string, ClubInfo> = {
  'premier-league': {
    id: 'premier-league',
    name: 'Premier League',
    shortName: 'EPL',
    monogram: 'PL',
    primary: '#3d195b',
    secondary: '#00ff85',
    accent: '#f4f7f4',
    shape: 'hex',
  },
  newcastle: {
    id: 'newcastle',
    name: 'Newcastle United',
    shortName: 'Newcastle',
    monogram: 'NUFC',
    primary: '#111618',
    secondary: '#e8efe9',
    accent: '#49b9ff',
    shape: 'shield',
  },
  'al-ahli': {
    id: 'al-ahli',
    name: 'Al-Ahli',
    shortName: 'Al-Ahli',
    monogram: 'AHL',
    primary: '#087544',
    secondary: '#f4f7f4',
    accent: '#8de2b5',
    shape: 'shield',
  },
  'al-nassr': {
    id: 'al-nassr',
    name: 'Al-Nassr',
    shortName: 'Al-Nassr',
    monogram: 'NSR',
    primary: '#f6c81f',
    secondary: '#0b2d6f',
    accent: '#152546',
    shape: 'circle',
  },
  inter: {
    id: 'inter',
    name: 'Inter',
    shortName: 'Inter',
    monogram: 'INT',
    primary: '#0a3a8c',
    secondary: '#11161d',
    accent: '#e4b84e',
    shape: 'circle',
  },
  lazio: {
    id: 'lazio',
    name: 'Lazio',
    shortName: 'Lazio',
    monogram: 'LAZ',
    primary: '#7cc2e8',
    secondary: '#f4f7f4',
    accent: '#13314f',
    shape: 'badge',
  },
  ittihad: {
    id: 'ittihad',
    name: 'Al Ittihad Alexandria',
    shortName: 'Al Ittihad',
    monogram: 'ITH',
    primary: '#0d7e39',
    secondary: '#f2e8a0',
    accent: '#ffffff',
    shape: 'shield',
  },
  zed: {
    id: 'zed',
    name: 'ZED FC',
    shortName: 'ZED FC',
    monogram: 'ZED',
    primary: '#0f281f',
    secondary: '#26d07c',
    accent: '#ffffff',
    shape: 'hex',
  },
  petrojet: {
    id: 'petrojet',
    name: 'Petrojet Suez',
    shortName: 'Petrojet',
    monogram: 'PTR',
    primary: '#c9212a',
    secondary: '#1c2b44',
    accent: '#f4f7f4',
    shape: 'shield',
  },
  modern: {
    id: 'modern',
    name: 'Modern Sport',
    shortName: 'Modern',
    monogram: 'MOD',
    primary: '#1b9e4b',
    secondary: '#f4f7f4',
    accent: '#062c14',
    shape: 'circle',
  },
  ceramica: {
    id: 'ceramica',
    name: 'Ceramica Cleopatra',
    shortName: 'Ceramica',
    monogram: 'CCL',
    primary: '#d45a1e',
    secondary: '#241510',
    accent: '#f8cc72',
    shape: 'hex',
  },
  'al-ahly-eg': {
    id: 'al-ahly-eg',
    name: 'Al Ahly',
    shortName: 'Al Ahly',
    monogram: 'AHY',
    primary: '#c81d25',
    secondary: '#1a1112',
    accent: '#f5d061',
    shape: 'shield',
  },
  trabzonspor: {
    id: 'trabzonspor',
    name: 'Trabzonspor',
    shortName: 'Trabzon',
    monogram: 'TS',
    primary: '#7c1d34',
    secondary: '#2c93c9',
    accent: '#f4f7f4',
    shape: 'badge',
  },
  sebat: {
    id: 'sebat',
    name: 'Sebat',
    shortName: 'Sebat',
    monogram: 'SBT',
    primary: '#1c2224',
    secondary: '#d9e3dc',
    accent: '#789681',
    shape: 'shield',
  },
  besiktas: {
    id: 'besiktas',
    name: 'Beşiktaş',
    shortName: 'Beşiktaş',
    monogram: 'BJK',
    primary: '#14171a',
    secondary: '#f4f7f4',
    accent: '#d92828',
    shape: 'badge',
  },
  eskisehir: {
    id: 'eskisehir',
    name: 'Eskisehirspor',
    shortName: 'Eskisehir',
    monogram: 'ESK',
    primary: '#e5bc17',
    secondary: '#161614',
    accent: '#c42126',
    shape: 'circle',
  },
  'aston-villa': {
    id: 'aston-villa',
    name: 'Aston Villa',
    shortName: 'A. Villa',
    monogram: 'AV',
    primary: '#670e36',
    secondary: '#95bfe5',
    accent: '#f6d462',
    shape: 'shield',
  },
  leeds: {
    id: 'leeds',
    name: 'Leeds United',
    shortName: 'Leeds',
    monogram: 'LUFC',
    primary: '#f1f4f6',
    secondary: '#1d428a',
    accent: '#ffcd00',
    shape: 'shield',
  },
  bolton: {
    id: 'bolton',
    name: 'Bolton Wanderers',
    shortName: 'Bolton',
    monogram: 'BWFC',
    primary: '#1a2f63',
    secondary: '#e8eef5',
    accent: '#d4363c',
    shape: 'badge',
  },
  burnley: {
    id: 'burnley',
    name: 'Burnley',
    shortName: 'Burnley',
    monogram: 'BFC',
    primary: '#6c1d45',
    secondary: '#99d6ea',
    accent: '#f2ca52',
    shape: 'shield',
  },
  sheffield: {
    id: 'sheffield',
    name: 'Sheffield United',
    shortName: 'Sheffield',
    monogram: 'SUFC',
    primary: '#cc2229',
    secondary: '#1a1a1d',
    accent: '#f4f7f4',
    shape: 'circle',
  },
  middlesbrough: {
    id: 'middlesbrough',
    name: 'Middlesbrough',
    shortName: 'Boro',
    monogram: 'MFC',
    primary: '#d41f28',
    secondary: '#f4f7f4',
    accent: '#181313',
    shape: 'shield',
  },
  brugge: {
    id: 'brugge',
    name: 'Club Brugge',
    shortName: 'Brugge',
    monogram: 'CLU',
    primary: '#006bb6',
    secondary: '#11161c',
    accent: '#f4f7f4',
    shape: 'circle',
  },
  charleroi: {
    id: 'charleroi',
    name: 'Royal Charleroi',
    shortName: 'Charleroi',
    monogram: 'RCSC',
    primary: '#15191d',
    secondary: '#f4f7f4',
    accent: '#9ca8b0',
    shape: 'badge',
  },
  modena: {
    id: 'modena',
    name: 'Modena FC',
    shortName: 'Modena',
    monogram: 'MFC',
    primary: '#d8e04e',
    secondary: '#192a61',
    accent: '#1a274d',
    shape: 'badge',
  },
  palermo: {
    id: 'palermo',
    name: 'Palermo',
    shortName: 'Palermo',
    monogram: 'PFC',
    primary: '#e2b6c2',
    secondary: '#1b1416',
    accent: '#23161b',
    shape: 'circle',
  },
  arsenal: {
    id: 'arsenal',
    name: 'Arsenal',
    shortName: 'Arsenal',
    monogram: 'ARS',
    primary: '#db0007',
    secondary: '#f4f7f4',
    accent: '#9c824a',
    shape: 'shield',
  },
  barcelona: {
    id: 'barcelona',
    name: 'Barcelona',
    shortName: 'Barça',
    monogram: 'FCB',
    primary: '#004d98',
    secondary: '#a50044',
    accent: '#edbb00',
    shape: 'shield',
  },
  'man-city': {
    id: 'man-city',
    name: 'Manchester City',
    shortName: 'Man City',
    monogram: 'MCI',
    primary: '#6cabdd',
    secondary: '#1c2c5b',
    accent: '#ffc659',
    shape: 'circle',
  },
  milan: {
    id: 'milan',
    name: 'AC Milan',
    shortName: 'Milan',
    monogram: 'ACM',
    primary: '#bf0a1d',
    secondary: '#111111',
    accent: '#f4f7f4',
    shape: 'badge',
  },
  juventus: {
    id: 'juventus',
    name: 'Juventus',
    shortName: 'Juventus',
    monogram: 'JUV',
    primary: '#161a1d',
    secondary: '#f4f7f4',
    accent: '#a9b8ad',
    shape: 'badge',
  },
};

export const MY_CLUB_OPTIONS = ['newcastle', 'arsenal', 'barcelona', 'man-city', 'al-nassr'];

export const DAY_OPTIONS: Array<{ id: FootballDayId; label: string; subLabel: string }> = [
  { id: 'wed23', label: 'Wed 23 Dec', subLabel: '23' },
  { id: 'yesterday', label: 'Yesterday', subLabel: '24' },
  { id: 'today', label: 'Today', subLabel: '25' },
  { id: 'tomorrow', label: 'Tomorrow', subLabel: '26' },
  { id: 'sun27', label: 'Sun 27 Dec', subLabel: '27' },
];

export const OVERVIEW_CARDS: OverviewCardItem[] = [
  {
    id: 'ov-epl',
    kind: 'league',
    title: 'Premier League',
    subtitle: 'Matchday 17',
    statusLabel: 'Overview',
    accent: '#fd3e00',
  },
  {
    id: 'ov-saudi',
    kind: 'match',
    title: '1 - 3',
    subtitle: 'Al-Ahli · Al-Nassr',
    homeClubId: 'al-ahli',
    awayClubId: 'al-nassr',
    homeScore: 1,
    awayScore: 3,
    statusLabel: 'FT',
    accent: '#f6c81f',
  },
  {
    id: 'ov-serie-a',
    kind: 'match',
    title: '1 - 2',
    subtitle: 'Inter · Lazio',
    homeClubId: 'inter',
    awayClubId: 'lazio',
    homeScore: 1,
    awayScore: 2,
    statusLabel: 'FT',
    accent: '#7cc2e8',
  },
  {
    id: 'ov-egypt',
    kind: 'match',
    title: '0 - 0',
    subtitle: 'Ittihad · ZED FC',
    homeClubId: 'ittihad',
    awayClubId: 'zed',
    homeScore: 0,
    awayScore: 0,
    statusLabel: "29'",
    accent: '#fd3e00',
  },
];

export const FOOTBALL_NEWS_TABS: Array<{ id: FootballNewsTab; label: string }> = [
  { id: 'for-you', label: 'For You' },
  { id: 'top-news', label: 'Top News' },
  { id: 'my-club', label: 'My Club' },
  { id: 'transfers', label: 'Transfer News' },
];

export const FOOTBALL_NEWS: FootballNewsItem[] = [
  {
    id: 'news-1',
    tabs: ['for-you', 'top-news'],
    source: 'KinoVolt Editorial',
    sourceCode: 'KV',
    sourceColor: '#fd3e00',
    timeAgo: '14 min ago',
    headline: 'The 20 best footballers in the world in 2026',
    excerpt:
      'From tireless midfield controllers to decisive wide forwards, our annual ranking weighs club dominance, big-match composure, and international impact.',
    likes: 184,
    comments: 42,
    artTheme: 'spotlight-20',
    featured: true,
    readTime: '6 min read',
  },
  {
    id: 'news-2',
    tabs: ['for-you', 'my-club', 'top-news'],
    source: 'immerFussball',
    sourceCode: 'iF',
    sourceColor: '#d45a1e',
    timeAgo: '2 hours ago',
    headline: 'The five best matches over the festive fixture window',
    excerpt:
      'Floodlit derbies, relentless press traps, and stoppage-time drama headline the busiest week of the European domestic calendar.',
    likes: 64,
    comments: 11,
    artTheme: 'derby-flare',
    readTime: '4 min read',
  },
  {
    id: 'news-3',
    tabs: ['my-club', 'top-news'],
    source: 'The Independent',
    sourceCode: 'TI',
    sourceColor: '#c92a2a',
    timeAgo: '3 hours ago',
    headline: 'Enzo Maresca issues warning as title race tightens ahead of Boxing Day',
    excerpt:
      'With only three points separating the top four, rotation discipline and defensive transitions look set to define the winter stretch.',
    likes: 92,
    comments: 29,
    artTheme: 'manager-brief',
    readTime: '3 min read',
  },
  {
    id: 'news-4',
    tabs: ['my-club'],
    source: 'EPL Index',
    sourceCode: 'EPL',
    sourceColor: '#256c3b',
    timeAgo: '4 hours ago',
    headline: 'Erling Haaland fitness update ahead of Newcastle vs Manchester City',
    excerpt:
      'Training ground footage suggests a cautious load plan, opening the door for fresh attacking combinations at St. James’ Park.',
    likes: 47,
    comments: 18,
    artTheme: 'haaland-duel',
    homeClubId: 'newcastle',
    awayClubId: 'man-city',
    readTime: '3 min read',
  },
  {
    id: 'news-5',
    tabs: ['for-you', 'transfers'],
    source: 'Barca Universal',
    sourceCode: 'BU',
    sourceColor: '#8d243b',
    timeAgo: '17 minutes ago',
    headline: 'Former Netherlands star highlights why Barcelona are keen on teenage defender',
    excerpt:
      'Ball progression under pressure and aerial composure have vaulted the 18-year-old center-back onto the Catalan club’s summer shortlist.',
    likes: 76,
    comments: 19,
    artTheme: 'barca-prospect',
    homeClubId: 'barcelona',
    featured: true,
    readTime: '4 min read',
  },
  {
    id: 'news-6',
    tabs: ['transfers', 'top-news'],
    source: 'caughtoffside',
    sourceCode: 'CO',
    sourceColor: '#3a4f40',
    timeAgo: '18 minutes ago',
    headline: 'AS Roma interested in signing wing-back Patrick Dorgu on loan option',
    excerpt:
      'Recruitment analysts in Rome see the versatile wide defender as an ideal fit for an aggressive back-three pressing system.',
    likes: 31,
    comments: 9,
    artTheme: 'roma-link',
    readTime: '2 min read',
  },
  {
    id: 'news-7',
    tabs: ['transfers', 'for-you'],
    source: 'Jornal do Fla',
    sourceCode: 'JF',
    sourceColor: '#b92b27',
    timeAgo: '31 minutes ago',
    headline: 'Solidarity clause details emerge around rumored Premier League move',
    excerpt:
      'Former academy clubs continue to track every milestone as European giants weigh record winter valuation packages.',
    likes: 58,
    comments: 24,
    artTheme: 'vini-transfer',
    homeClubId: 'arsenal',
    readTime: '3 min read',
  },
  {
    id: 'news-8',
    tabs: ['for-you', 'top-news'],
    source: 'Tactical Pitch',
    sourceCode: 'TP',
    sourceColor: '#1f6a3c',
    timeAgo: '52 minutes ago',
    headline: 'Inside the high line: how Serie B contenders unlocked space against Palermo',
    excerpt:
      'Rest-defense geometry and third-man midfield runs broke Palermo’s mid-block early in the opening half.',
    likes: 43,
    comments: 8,
    artTheme: 'tactical-press',
    homeClubId: 'modena',
    awayClubId: 'palermo',
    readTime: '5 min read',
  },
  {
    id: 'news-9',
    tabs: ['my-club', 'for-you'],
    source: 'Stadium Dispatch',
    sourceCode: 'SD',
    sourceColor: '#2c4c34',
    timeAgo: '5 hours ago',
    headline: 'Under the floodlights: late-kickoff form across Europe’s top five leagues',
    excerpt:
      'Home supporters are driving an unexpected surge in second-half shot volume during prime evening broadcast slots.',
    likes: 28,
    comments: 6,
    artTheme: 'stadium-night',
    readTime: '4 min read',
  },
];

export const FOOTBALL_LEAGUES: Record<string, FootballLeague> = {
  'saudi-super-cup': {
    id: 'saudi-super-cup',
    name: 'Saudi Super Cup',
    round: 'Final',
    country: 'Saudi Arabia',
    followed: true,
    actionLabel: 'See Matchday',
    accent: '#f6c81f',
    monogram: 'SSC',
  },
  'egyptian-pl': {
    id: 'egyptian-pl',
    name: 'Egyptian Premier League',
    round: 'Matchday 12',
    country: 'Egypt',
    followed: false,
    actionLabel: 'See Table',
    accent: '#26d07c',
    monogram: 'EPL',
  },
  'turkiye-kupasi': {
    id: 'turkiye-kupasi',
    name: 'Türkiye Kupasi',
    round: 'Round 5',
    country: 'Türkiye',
    followed: false,
    actionLabel: 'See Matchday',
    accent: '#e03131',
    monogram: 'TK',
  },
  'premier-league': {
    id: 'premier-league',
    name: 'Premier League',
    round: 'Matchday 17',
    country: 'England',
    followed: true,
    actionLabel: 'See Table',
    accent: '#fd3e00',
    monogram: 'PL',
  },
  championship: {
    id: 'championship',
    name: 'EFL Championship',
    round: 'Matchday 23',
    country: 'England',
    followed: false,
    actionLabel: 'See Table',
    accent: '#e8b931',
    monogram: 'EFL',
  },
  'pro-league': {
    id: 'pro-league',
    name: 'Pro League',
    round: 'Matchday 16',
    country: 'Belgium',
    followed: false,
    actionLabel: 'See Table',
    accent: '#20c997',
    monogram: 'PRO',
  },
  'serie-a': {
    id: 'serie-a',
    name: 'Serie A',
    round: 'Matchday 17',
    country: 'Italy',
    followed: true,
    actionLabel: 'See Table',
    accent: '#7cc2e8',
    monogram: 'SA',
  },
};

export const FOOTBALL_MATCHES: FootballMatch[] = [
  // Wed 23 Dec
  {
    id: 'm-wed-1',
    day: 'wed23',
    leagueId: 'serie-a',
    homeClubId: 'inter',
    awayClubId: 'lazio',
    status: 'ft',
    homeScore: 1,
    awayScore: 2,
    venue: 'San Siro, Milan',
    broadcastChannel: 'KV Sport 1',
    odds: { home: '1.68', draw: '3.75', away: '4.90' },
    possession: [58, 42],
    shotsOnTarget: [5, 6],
  },
  {
    id: 'm-wed-2',
    day: 'wed23',
    leagueId: 'premier-league',
    homeClubId: 'arsenal',
    awayClubId: 'man-city',
    status: 'ft',
    homeScore: 2,
    awayScore: 2,
    venue: 'Emirates Stadium, London',
    broadcastChannel: 'KV Sport 1',
    odds: { home: '2.35', draw: '3.40', away: '2.85' },
    possession: [49, 51],
    shotsOnTarget: [6, 5],
  },

  // Yesterday
  {
    id: 'm-yest-1',
    day: 'yesterday',
    leagueId: 'saudi-super-cup',
    homeClubId: 'al-ahli',
    awayClubId: 'al-nassr',
    status: 'ft',
    homeScore: 1,
    awayScore: 3,
    venue: 'Prince Sultan Stadium',
    broadcastChannel: 'KV Sport 1',
    odds: { home: '2.95', draw: '3.55', away: '2.18' },
    possession: [46, 54],
    shotsOnTarget: [4, 8],
  },
  {
    id: 'm-yest-2',
    day: 'yesterday',
    leagueId: 'serie-a',
    homeClubId: 'milan',
    awayClubId: 'juventus',
    status: 'ft',
    homeScore: 1,
    awayScore: 0,
    venue: 'San Siro, Milan',
    broadcastChannel: 'KV Sport 2',
    odds: { home: '2.45', draw: '3.15', away: '2.95' },
    possession: [53, 47],
    shotsOnTarget: [5, 2],
  },

  // Today (exact reference scores & fixtures)
  {
    id: 'm-today-1',
    day: 'today',
    leagueId: 'egyptian-pl',
    homeClubId: 'ittihad',
    awayClubId: 'zed',
    status: 'live',
    minute: "29'",
    homeScore: 0,
    awayScore: 0,
    venue: 'Alexandria Stadium',
    broadcastChannel: 'KV Sport 1',
    odds: { home: '2.80', draw: '2.95', away: '2.60' },
    possession: [44, 56],
    shotsOnTarget: [1, 2],
  },
  {
    id: 'm-today-2',
    day: 'today',
    leagueId: 'egyptian-pl',
    homeClubId: 'petrojet',
    awayClubId: 'modern',
    status: 'upcoming',
    kickoff: '03:00 AM',
    venue: 'Suez Army Stadium',
    odds: { home: '3.10', draw: '3.05', away: '2.32' },
  },
  {
    id: 'm-today-3',
    day: 'today',
    leagueId: 'egyptian-pl',
    homeClubId: 'ceramica',
    awayClubId: 'al-ahly-eg',
    status: 'upcoming',
    kickoff: '03:00 AM',
    venue: 'Cairo International Stadium',
    odds: { home: '5.40', draw: '3.80', away: '1.62' },
  },
  {
    id: 'm-today-4',
    day: 'today',
    leagueId: 'turkiye-kupasi',
    homeClubId: 'trabzonspor',
    awayClubId: 'sebat',
    status: 'upcoming',
    kickoff: '01:00 AM',
    venue: 'Papara Park',
    odds: { home: '1.18', draw: '6.50', away: '11.5' },
  },
  {
    id: 'm-today-5',
    day: 'today',
    leagueId: 'turkiye-kupasi',
    homeClubId: 'besiktas',
    awayClubId: 'eskisehir',
    status: 'upcoming',
    kickoff: '02:30 AM',
    venue: 'Tüpraş Stadium',
    odds: { home: '1.24', draw: '5.80', away: '9.40' },
  },

  // Tomorrow (exact reference fixtures)
  {
    id: 'm-tom-1',
    day: 'tomorrow',
    leagueId: 'premier-league',
    homeClubId: 'aston-villa',
    awayClubId: 'leeds',
    status: 'upcoming',
    kickoff: '09:30 PM',
    venue: 'Villa Park, Birmingham',
    broadcastChannel: 'KV Sport 1',
    odds: { home: '1.78', draw: '3.65', away: '4.40' },
  },
  {
    id: 'm-tom-2',
    day: 'tomorrow',
    leagueId: 'championship',
    homeClubId: 'bolton',
    awayClubId: 'burnley',
    status: 'upcoming',
    kickoff: '09:30 PM',
    venue: 'Toughsheet Stadium',
    odds: { home: '3.30', draw: '3.25', away: '2.18' },
  },
  {
    id: 'm-tom-3',
    day: 'tomorrow',
    leagueId: 'championship',
    homeClubId: 'sheffield',
    awayClubId: 'middlesbrough',
    status: 'upcoming',
    kickoff: '09:30 PM',
    venue: 'Bramall Lane',
    odds: { home: '2.25', draw: '3.30', away: '3.15' },
  },
  {
    id: 'm-tom-4',
    day: 'tomorrow',
    leagueId: 'pro-league',
    homeClubId: 'brugge',
    awayClubId: 'charleroi',
    status: 'upcoming',
    kickoff: '09:30 PM',
    venue: 'Jan Breydel Stadium',
    odds: { home: '1.48', draw: '4.30', away: '6.20' },
  },

  // Sun 27 Dec
  {
    id: 'm-sun-1',
    day: 'sun27',
    leagueId: 'premier-league',
    homeClubId: 'newcastle',
    awayClubId: 'man-city',
    status: 'upcoming',
    kickoff: '04:30 PM',
    venue: "St. James' Park",
    broadcastChannel: 'KV Sport 1',
    odds: { home: '3.45', draw: '3.55', away: '2.05' },
  },
  {
    id: 'm-sun-2',
    day: 'sun27',
    leagueId: 'serie-a',
    homeClubId: 'modena',
    awayClubId: 'palermo',
    status: 'upcoming',
    kickoff: '07:45 PM',
    venue: 'Stadio Alberto Braglia',
    broadcastChannel: 'KV Sport 2',
    odds: { home: '2.40', draw: '3.10', away: '2.95' },
  },
];

export const LIVE_HERO_EVENTS: LiveHeroEvent[] = [
  {
    id: 'live-mod-pal',
    homeClubId: 'modena',
    awayClubId: 'palermo',
    homeScore: 1,
    awayScore: 1,
    competition: 'Serie B · Live Broadcast',
    statusText: 'WATCH LIVE',
    isLive: true,
    viewers: '48.2K',
    channelName: 'KV Sport 1',
    leftTint: '#b8c744',
    rightTint: '#c88fa1',
    leftInk: '#12224c',
    rightInk: '#1a1216',
    stadium: 'Stadio Alberto Braglia',
    commentary: 'English · Italian Stadium Audio',
  },
  {
    id: 'live-ith-zed',
    homeClubId: 'ittihad',
    awayClubId: 'zed',
    homeScore: 0,
    awayScore: 0,
    competition: 'Egyptian Premier League · 29′',
    statusText: 'LIVE NOW',
    isLive: true,
    viewers: '31.9K',
    channelName: 'KV Sport 2',
    leftTint: '#116d3b',
    rightTint: '#0e3c30',
    leftInk: '#f4f7f4',
    rightInk: '#54f09d',
    stadium: 'Alexandria Stadium',
    commentary: 'English · Arabic Field Feed',
  },
  {
    id: 'live-new-mci',
    homeClubId: 'newcastle',
    awayClubId: 'man-city',
    competition: 'Premier League · Pre-Match Studio',
    statusText: 'COMING UP',
    isLive: false,
    viewers: '12.4K waiting',
    channelName: 'KV Tactical',
    leftTint: '#182120',
    rightTint: '#488ec4',
    leftInk: '#f4f7f4',
    rightInk: '#061423',
    stadium: "St. James' Park",
    commentary: 'Tactical All-22 Feed',
  },
  {
    id: 'live-ahl-nsr',
    homeClubId: 'al-ahli',
    awayClubId: 'al-nassr',
    homeScore: 1,
    awayScore: 3,
    competition: 'Saudi Super Cup · Full Replay',
    statusText: 'FULL REPLAY',
    isLive: false,
    viewers: '84.6K',
    channelName: 'Goal Zone',
    leftTint: '#0d6f44',
    rightTint: '#e3b921',
    leftInk: '#f4f7f4',
    rightInk: '#0d224f',
    stadium: 'Prince Sultan Stadium',
    commentary: 'Enhanced 4K Replay',
  },
];

export const LIVE_CHANNELS: LiveChannel[] = [
  {
    id: 'ch-kv1',
    name: 'KV Sport 1',
    code: 'CH 01',
    nowPlaying: 'Modena vs Palermo',
    subtitle: 'Serie B · 64′ Second Half',
    isLive: true,
    viewers: '48.2K',
    accent: '#fd3e00',
    category: 'Matchday',
    minuteLabel: "64'",
  },
  {
    id: 'ch-kv2',
    name: 'KV Sport 2',
    code: 'CH 02',
    nowPlaying: 'Al Ittihad vs ZED FC',
    subtitle: 'Egyptian PL · 29′ First Half',
    isLive: true,
    viewers: '31.9K',
    accent: '#3ad46f',
    category: 'Matchday',
    minuteLabel: "29'",
  },
  {
    id: 'ch-tac',
    name: 'Pitch Tactical',
    code: 'CH 03',
    nowPlaying: 'All-22 Overhead Cam',
    subtitle: 'Live pressing & spacing view',
    isLive: true,
    viewers: '14.5K',
    accent: '#7cc2e8',
    category: 'Tactical',
    minuteLabel: 'LIVE',
  },
  {
    id: 'ch-press',
    name: 'Press Room',
    code: 'CH 04',
    nowPlaying: 'Post-Match Briefings',
    subtitle: 'Manager reactions & mixed zone',
    isLive: true,
    viewers: '9.1K',
    accent: '#f6c81f',
    category: 'Press',
    minuteLabel: 'LIVE',
  },
  {
    id: 'ch-goal',
    name: 'Goal Zone',
    code: 'CH 05',
    nowPlaying: 'Saudi Super Cup Replay',
    subtitle: 'Al-Ahli 1–3 Al-Nassr · Extended',
    isLive: false,
    viewers: '22.8K',
    accent: '#d9a441',
    category: 'Studio',
  },
  {
    id: 'ch-night',
    name: 'Derby Cam',
    code: 'CH 06',
    nowPlaying: 'Stadium Atmosphere',
    subtitle: 'Uncut crowd audio · San Siro',
    isLive: true,
    viewers: '16.4K',
    accent: '#5fd174',
    category: 'Matchday',
    minuteLabel: 'LIVE',
  },
  ...([
    ['KV Sport 3', 'Bolton vs Burnley Preview', 'EFL Championship', true, '19.2K', '#fd3e00', 'Matchday', 'LIVE'],
    ['KV Sport 4', 'Sheffield vs Middlesbrough', 'Pre-Match Build-Up', true, '11.4K', '#3ad46f', 'Matchday', 'LIVE'],
    ['KV Sport 5', 'Club Brugge vs Charleroi', 'Pro League Feed', true, '8.7K', '#7cc2e8', 'Matchday', 'LIVE'],
    ['KV Sport 6', 'Aston Villa vs Leeds', 'Matchweek Studio', false, '15.3K', '#f6c81f', 'Studio', ''],
    ['KV Sport 7', 'Premier League 24/7', 'Classic Title Deciders', false, '24.1K', '#fd3e00', 'Sports TV', ''],
    ['KV Sport 8', 'Serie A Arena', 'Tactical Weekend Preview', true, '13.6K', '#7cc2e8', 'Regional', 'LIVE'],
    ['KV Sport 9', 'LaLiga Direct', 'Matchday Classics', false, '28.9K', '#e66c2c', 'Regional', ''],
    ['KV Sport 10', 'Bundesliga Live', 'High-Press Digest', true, '17.2K', '#db3236', 'Regional', 'LIVE'],
    ['KV Sport 11', 'Ligue 1 Hub', 'Evening Kickoff Desk', false, '9.8K', '#4da3ff', 'Regional', ''],
    ['KV Sport 12', 'EFL Extra', 'Championship Goal Show', true, '10.5K', '#f6c81f', 'Regional', 'LIVE'],
    ['Champions Studio', 'European Nights Live', 'Panel Analysis & Draw', true, '36.4K', '#5d8bff', 'Studio', 'LIVE'],
    ['Matchday Central', 'Global Score Center', 'Non-stop live updates', true, '41.0K', '#fd3e00', 'Sports TV', 'LIVE'],
    ['Goal Rush HD', 'Every Goal As It Goes In', 'Multiplex live whip-around', true, '29.7K', '#ff5720', 'Matchday', 'LIVE'],
    ['Tactics Lab', 'Half-Space Breakdowns', 'Coach telestrator live', true, '12.3K', '#3da846', 'Tactical', 'LIVE'],
    ['Keeper Cam', 'Behind The Goal Live', 'Low-angle shot-stopper feed', true, '6.4K', '#52c95a', 'Tactical', 'LIVE'],
    ['Touchline Audio', 'Raw Mic Broadcast', 'Zero commentary stream', true, '14.2K', '#3ad46f', 'Matchday', 'LIVE'],
    ['Academy TV', 'U21 Premier Cup', 'Youth talent showcase', true, '5.1K', '#7cc2e8', 'Regional', 'LIVE'],
    ['Women’s Game HD', 'WSL & European Highlights', 'Feature matches & studio', false, '11.9K', '#e2b6c2', 'Sports TV', ''],
    ['Classic Finals', 'Archive 4K Remasters', '1999 to 2025 full replays', false, '18.6K', '#d9a441', 'Sports TV', ''],
    ['Transfer Desk', 'January Window Live', 'Verified club reports', true, '22.4K', '#fd3e00', 'Press', 'LIVE'],
    ['Ref Watch', 'VAR & Rules Explained', 'Live officiating desk', false, '7.8K', '#9ca8b0', 'Press', ''],
    ['Scouting Room', 'Data & Radar Profiles', 'Breakout U21 prospects', false, '6.9K', '#3da846', 'Tactical', ''],
    ['Tunnel Access', 'Pre-Match Walkouts', 'Home & away corridors', true, '15.8K', '#f6c81f', 'Press', 'LIVE'],
    ['Stadium Sound', 'Floodlight Ambience', 'Live European grounds', true, '10.1K', '#52c95a', 'Sports TV', 'LIVE'],
    ['Highlights 24', 'Rolling 90-Second Clips', 'Instant matchday recaps', false, '33.5K', '#fd3e00', 'Sports TV', ''],
    ['Late Night Pitch', 'Overnight Football Talk', 'Debates & phone-in', true, '8.3K', '#7cc2e8', 'Studio', 'LIVE'],
    ['Sunday League', 'Grassroots Stories', 'Community cup features', false, '4.2K', '#3ad46f', 'Sports TV', ''],
    ['Derby Archive', 'Greatest Rivalries', 'Full classic 90 minutes', false, '14.9K', '#db3236', 'Sports TV', ''],
    ['Coach Corner', 'Press Conference Feed', 'Unedited manager Q&As', true, '11.2K', '#f6c81f', 'Press', 'LIVE'],
    ['Stats Center', 'Live xG & Shot Maps', 'Real-time optical data', true, '9.5K', '#3da846', 'Tactical', 'LIVE'],
    ['Fan Zone TV', 'Watchalong Live', 'Supporter terrace views', true, '13.1K', '#ff5720', 'Studio', 'LIVE'],
    ['Extra Time', '120-Minute Classics', 'Shootout specials', false, '10.4K', '#d9a441', 'Sports TV', ''],
    ['Final Whistle', 'Post-Match Wrap', 'Managers & pundits live', true, '21.6K', '#fd3e00', 'Studio', 'LIVE'],
    ['Copa Direct', 'South American Football', 'Libertadores & classic nights', true, '16.7K', '#f6c81f', 'Regional', 'LIVE'],
    ['Eredivisie Live', 'Dutch Top Flight', 'Ajax, PSV & Feyenoord', false, '7.4K', '#ff7b00', 'Regional', ''],
    ['Liga Portugal', 'Primeira Night Feed', 'Lisbon & Porto coverage', false, '6.8K', '#3ad46f', 'Regional', ''],
    ['Süper Lig TV', 'Türkiye Kupasi Live', 'Trabzonspor & Beşiktaş', true, '18.1K', '#e03131', 'Regional', 'LIVE'],
    ['Saudi Pro HD', 'Riyadh Matchday Live', 'Al-Ahli & Al-Nassr studio', true, '27.3K', '#f6c81f', 'Regional', 'LIVE'],
    ['MLS Night', 'North American Feed', 'Late kickoff live desk', false, '9.2K', '#4da3ff', 'Regional', ''],
    ['Brazil Futebol', 'Brasileirão Classics', 'Maracanã & São Paulo', false, '14.0K', '#3ad46f', 'Regional', ''],
    ['J-League Now', 'Tokyo Live Match Feed', 'East Asia studio & clips', false, '5.6K', '#7cc2e8', 'Regional', ''],
    ['K-League Live', 'Seoul Matchweek', 'Live coverage & replays', false, '4.8K', '#5d8bff', 'Regional', ''],
    ['CAF Total TV', 'African Cup & League', 'Cairo & Casablanca feed', true, '23.4K', '#26d07c', 'Regional', 'LIVE'],
    ['AFC Live', 'Asian Champions Feed', 'Knockout & group previews', false, '11.3K', '#f6c81f', 'Regional', ''],
    ['EuroSport Pulse', 'Multi-Sport Live TV', 'Cycling, tennis & athletics', true, '16.2K', '#4da3ff', 'Sports TV', 'LIVE'],
    ['World Sports 1', 'Global Live Headlines', '24-hour TV broadcast', true, '20.5K', '#7cc2e8', 'Sports TV', 'LIVE'],
    ['World Sports 2', 'Live Arena Coverage', 'Motorsport & court sports', true, '12.9K', '#fd3e00', 'Sports TV', 'LIVE'],
    ['Court & Track', 'Live Indoor Athletics', 'Meet broadcasts & studio', false, '4.5K', '#52c95a', 'Sports TV', ''],
    ['Boxing Ring HD', 'Fight Week Pressers', 'Weigh-ins & classic bouts', true, '14.8K', '#e03131', 'Sports TV', 'LIVE'],
    ['Grand Slam TV', 'Live Court Feed', 'Baseline rallies & studio', false, '15.2K', '#3ad46f', 'Sports TV', ''],
    ['Paddock Live', 'Race Weekend Desk', 'Qualifying & pitlane audio', true, '19.7K', '#ff5720', 'Sports TV', 'LIVE'],
    ['DocuPitch TV', 'Football Cinema 24/7', 'Club documentaries & essays', false, '11.6K', '#d9a441', 'Studio', ''],
    ['Morning Kickoff', 'Daily Briefing Show', 'Fixtures, injuries & lineups', true, '13.4K', '#3da846', 'Studio', 'LIVE'],
    ['Set Piece Lab', 'Dead-Ball Analysis', 'Corners, free kicks & pens', false, '6.2K', '#7cc2e8', 'Tactical', ''],
  ] as const).map(
    ([name, nowPlaying, subtitle, isLive, viewers, accent, category, minuteLabel], i) => ({
      id: `ch-dir-${i + 7}`,
      name,
      code: `CH ${String(i + 7).padStart(2, '0')}`,
      nowPlaying,
      subtitle,
      isLive,
      viewers,
      accent,
      category,
      ...(minuteLabel ? { minuteLabel } : {}),
    })
  ),
];

export const FOOTBALL_VIDEOS: FootballVideo[] = [
  {
    id: 'vid-2',
    title: 'Al-Ahli 1–3 Al-Nassr: Every goal',
    caption:
      'All four goals from the Super Cup Final, including the curling opening strike and the stoppage-time counter that sealed the trophy in front of a packed house.',
    channel: 'KinoVolt Pitch',
    channelCode: 'KV',
    channelColor: '#fd3e00',
    verified: true,
    duration: '04:18',
    category: 'highlights',
    views: '188K',
    likes: 9420,
    commentsCount: 512,
    sampleComments: [
      { id: 'c3', author: 'Samir R.', text: 'Third goal transition was pure class.', timeAgo: '8m' },
      { id: 'c4', author: 'Daniel O.', text: 'Crowd atmosphere jumped right through the screen.', timeAgo: '22m' },
    ],
    publishedAgo: '4h',
    artTheme: 'derby-flare',
    orientation: 'landscape',
    tag: 'Highlight',
  },
  {
    id: 'vid-1',
    title: 'Jaissle frustrated by missed chances',
    caption:
      'Post-match reaction after a tense cup battle decided by fine margins inside both penalty boxes and ruthless counter-attacking transitions late in the second half.',
    channel: 'Hayters TV',
    channelCode: 'HTV',
    channelColor: '#2fbf4f',
    verified: true,
    duration: '01:06',
    category: 'highlights',
    views: '42K',
    likes: 1840,
    commentsCount: 124,
    sampleComments: [
      { id: 'c1', author: 'Tariq M.', text: 'Brutal final 20 minutes, deserved better.', timeAgo: '14m' },
      { id: 'c2', author: 'Nadia K.', text: 'That backline pressed too high twice.', timeAgo: '38m' },
    ],
    publishedAgo: '2h',
    artTheme: 'manager-brief',
    orientation: 'portrait',
    tag: 'Short',
  },
  {
    id: 'vid-3',
    title: 'Modena vs Palermo warm-up shapes',
    caption:
      'Pitchside view breaking down the opening pressing traps, midfield triangles, and high full-back positioning just before kickoff under the lights.',
    channel: 'KV Live Feed',
    channelCode: 'LF',
    channelColor: '#4da3ff',
    verified: true,
    duration: 'LIVE',
    category: 'live',
    views: '48K',
    likes: 3210,
    commentsCount: 206,
    sampleComments: [
      { id: 'c5', author: 'Marco V.', text: 'Modena right side looks super sharp tonight.', timeAgo: '3m' },
      { id: 'c6', author: 'Lina D.', text: 'Love this quiet overhead angle.', timeAgo: '11m' },
    ],
    publishedAgo: 'Now',
    artTheme: 'tactical-press',
    orientation: 'portrait',
    tag: 'Live',
  },
  {
    id: 'vid-5',
    title: 'Inter 1–2 Lazio: Clinical transitions',
    caption:
      'How Lazio waited calmly in a compact mid-block before springing two vertical passes in under six seconds to turn San Siro quiet.',
    channel: 'Calcio Frame',
    channelCode: 'CF',
    channelColor: '#69b3e7',
    verified: true,
    duration: '03:42',
    category: 'highlights',
    views: '95K',
    likes: 4860,
    commentsCount: 289,
    sampleComments: [
      { id: 'c8', author: 'Giulia B.', text: 'Midfield timing on that second assist is unreal.', timeAgo: '19m' },
    ],
    publishedAgo: '6h',
    artTheme: 'haaland-duel',
    orientation: 'landscape',
    tag: 'Highlight',
  },
  {
    id: 'vid-4',
    title: 'St. James’ Park under the lights',
    caption:
      'Why late-kickoff fixtures in the north-east tilt momentum toward relentless pressing teams during the festive winter sprint.',
    channel: 'Stadium Dispatch',
    channelCode: 'SD',
    channelColor: '#44b85e',
    verified: true,
    duration: '02:54',
    category: 'feed',
    views: '29K',
    likes: 1120,
    commentsCount: 78,
    sampleComments: [
      { id: 'c7', author: 'Callum H.', text: 'Nothing beats floodlights on Boxing Day.', timeAgo: '1h' },
    ],
    publishedAgo: '3h',
    artTheme: 'stadium-night',
    orientation: 'portrait',
    tag: 'Short',
  },
  {
    id: 'vid-6',
    title: 'Alexandria touchline raw audio',
    caption:
      'No commentary — just crisp pitchside microphones capturing captain shouts, boots on grass, and the roar of Alexandria Stadium.',
    channel: 'KV Field Cam',
    channelCode: 'FC',
    channelColor: '#fd3e00',
    verified: true,
    duration: 'LIVE',
    category: 'live',
    views: '19K',
    likes: 2040,
    commentsCount: 94,
    sampleComments: [
      { id: 'c9', author: 'Youssef A.', text: 'Zero commentary mode is the best feature here.', timeAgo: '5m' },
    ],
    publishedAgo: 'Now',
    artTheme: 'spotlight-20',
    orientation: 'portrait',
    tag: 'Live',
  },
  {
    id: 'vid-7',
    title: 'Five U21 defenders scouts love',
    caption:
      'Ball-carrying poise, recovery speed, and aerial timing across Europe’s breakout teenage center-backs heading into January.',
    channel: 'Scout Journal',
    channelCode: 'SJ',
    channelColor: '#d9a441',
    verified: true,
    duration: '05:12',
    category: 'feed',
    views: '61K',
    likes: 2980,
    commentsCount: 163,
    sampleComments: [
      { id: 'c10', author: 'Hana L.', text: 'That left-footed recovery tackle at 02:14 is absurd.', timeAgo: '44m' },
    ],
    publishedAgo: '5h',
    artTheme: 'barca-prospect',
    orientation: 'landscape',
    tag: 'Highlight',
  },
  {
    id: 'vid-8',
    title: '60 seconds of pure derby noise',
    caption:
      'From tunnel entrance to the opening whistle — raw handheld clip from the south stand before kickoff.',
    channel: 'Terrace Cut',
    channelCode: 'TC',
    channelColor: '#db3236',
    verified: true,
    duration: '00:58',
    category: 'feed',
    views: '74K',
    likes: 5130,
    commentsCount: 241,
    sampleComments: [
      { id: 'c11', author: 'Omar F.', text: 'Instant chills every single time.', timeAgo: '17m' },
    ],
    publishedAgo: '1h',
    artTheme: 'christmas-fixtures',
    orientation: 'portrait',
    tag: 'Short',
  },
  {
    id: 'vid-9',
    title: 'Top corner free-kick camera angle',
    caption:
      'Slow-motion behind-the-wall shot tracking the exact dip and late swerve past the outstretched keeper.',
    channel: 'KinoVolt Pitch',
    channelCode: 'KV',
    channelColor: '#fd3e00',
    verified: true,
    duration: '00:34',
    category: 'highlights',
    views: '132K',
    likes: 8890,
    commentsCount: 377,
    sampleComments: [
      { id: 'c12', author: 'Leo P.', text: 'Physics barely explains that curve.', timeAgo: '29m' },
    ],
    publishedAgo: '3h',
    artTheme: 'roma-link',
    orientation: 'portrait',
    tag: 'Short',
  },
  {
    id: 'vid-10',
    title: 'Arsenal 2–2 Man City: Tactical recap',
    caption:
      'Full breakdown of the midfield pressing duel, late set-piece equalizer, and how both benches adjusted shape after the hour mark.',
    channel: 'Tactics Lab',
    channelCode: 'TL',
    channelColor: '#3da846',
    verified: true,
    duration: '06:05',
    category: 'highlights',
    views: '154K',
    likes: 7620,
    commentsCount: 418,
    sampleComments: [
      { id: 'c13', author: 'Ben T.', text: 'Rest defense comparison at 03:20 is spot on.', timeAgo: '12m' },
    ],
    publishedAgo: '7h',
    artTheme: 'vini-transfer',
    orientation: 'landscape',
    tag: 'Highlight',
  },
];
