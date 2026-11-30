// Game rules shared by the pages. The battle job (pipeline/battle.py) uses the same numbers: keep them in sync.

export const BUDGET = 100000000

// guilds, parties and fights (sql/005_guilds.sql enforces the same numbers)
export const COUNTRIES = { NG: 'Nigeria' } // more open as the game goes worldwide
export const GUILD_MAX = 30
export const PARTY_MAX = 5
export const OCCASIONS = [['battle', 'Battle'], ['tournament', 'Tournament']]

export const SLOT_DEFS = [
  { type: 'Champion', count: 2, points: 5, color: 'text-amber-400', border: 'border-amber-500/30 bg-amber-500/5', empty: 'border-amber-500/20' },
  { type: 'Specialist', count: 3, points: 4, color: 'text-purple-400', border: 'border-purple-500/30 bg-purple-500/5', empty: 'border-purple-500/20' },
  { type: 'Support', count: 2, points: 3, color: 'text-blue-400', border: 'border-blue-500/30 bg-blue-500/5', empty: 'border-blue-500/20' },
  { type: 'Medic', count: 1, points: 3, color: 'text-green-400', border: 'border-green-500/30 bg-green-500/5', empty: 'border-green-500/20' },
  { type: 'Sub', count: 2, points: 1, color: 'text-zinc-400', border: 'border-zinc-700/30 bg-zinc-800/30', empty: 'border-zinc-700/30' },
]

export const SLOT_COLORS = Object.fromEntries(SLOT_DEFS.map(d => [d.type, d.color]))

export const DRAW_POINTS = 1
export const MEDIC_BOOST = 1.5

export const POWER_TYPES = ['Physical', 'Tactical', 'Cursed', 'Spiritual', 'Elemental', 'Mythic']
// each type beats the next one in the circle
export const BEATS = Object.fromEntries(POWER_TYPES.map((t, i) => [t, POWER_TYPES[(i + 1) % POWER_TYPES.length]]))

export const POWER_COLORS = {
  Physical: 'text-orange-400',
  Elemental: 'text-blue-400',
  Spiritual: 'text-purple-400',
  Tactical: 'text-yellow-400',
  Cursed: 'text-red-400',
  Mythic: 'text-pink-400',
}

// hex values for glows and edges (the class map above can't feed inline styles)
export const POWER_HEX = { Physical: '#fb923c', Tactical: '#60a5fa', Cursed: '#c084fc', Spiritual: '#5eead4', Elemental: '#4ade80', Mythic: '#fbbf24' }

export const POWER_BADGES = {
  Physical: 'bg-orange-500/20 text-orange-400',
  Elemental: 'bg-blue-500/20 text-blue-400',
  Spiritual: 'bg-purple-500/20 text-purple-400',
  Tactical: 'bg-yellow-500/20 text-yellow-400',
  Cursed: 'bg-red-500/20 text-red-400',
  Mythic: 'bg-pink-500/20 text-pink-400',
}

// season points needed, lowest first. pipeline/battle.py holds the same floors.
export const RANKS = [
  { name: 'Rookie', min: 0, color: 'text-zinc-500', bg: 'border-zinc-700/30 bg-zinc-900/50' },
  { name: 'Ronin', min: 100, color: 'text-zinc-400', bg: 'border-zinc-600/30 bg-zinc-800/30' },
  { name: 'Adept', min: 250, color: 'text-green-400', bg: 'border-green-500/30 bg-green-500/5' },
  { name: 'Veteran', min: 500, color: 'text-blue-400', bg: 'border-blue-500/30 bg-blue-500/5' },
  { name: 'Vanguard', min: 850, color: 'text-cyan-400', bg: 'border-cyan-500/30 bg-cyan-500/5' },
  { name: 'Warlord', min: 1300, color: 'text-red-400', bg: 'border-red-500/30 bg-red-500/5' },
  { name: 'Conqueror', min: 1900, color: 'text-orange-400', bg: 'border-orange-500/30 bg-orange-500/5' },
  { name: 'Sovereign', min: 2700, color: 'text-purple-400', bg: 'border-purple-500/30 bg-purple-500/5' },
  { name: 'Immortal', min: 3800, color: 'text-pink-400', bg: 'border-pink-500/30 bg-pink-500/5' },
  { name: 'Legendary', min: 5500, color: 'text-yellow-400', bg: 'border-yellow-500/30 bg-yellow-500/5' },
]
export const rankFor = (points) => RANKS.findLast(r => Number(points || 0) >= r.min).name
// points change a player's rank; reaching the top once keeps the legend badge
export function addPoints(row, points) {
  row.season_points = Number(row.season_points || 0) + points
  row.all_time_points = Number(row.all_time_points || 0) + points
  row.current_rank = rankFor(row.season_points)
  row.is_legend = row.is_legend || row.current_rank === 'Legendary'
}

export const rankInfo = (name) => RANKS.find(r => r.name === name) || RANKS[0]

export const nextRank = (points) => RANKS.find(r => r.min > points) || null

export const STATS = ['strength', 'speed', 'defence', 'technique', 'magic', 'iq', 'aura']

export const formatGold = (g) => (g || g === 0) ? `${Math.round(g / 1000000)}M` : '—'

export const formatPoints = (p) => Math.round(Number(p || 0) * 10) / 10

// usernames can't hold spaces and the headings are all capitals, so "DemoPlayer" reads as one long word.
// For display only: sign-in, search and avatars keep the stored name.
export const displayName = (username = '') => username
  .replace(/_+/g, ' ')
  .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
  .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
  .trim() || username

// Thursday 19:00 UTC, matching .github/workflows/battles.yml
export const nextBattle = (now = new Date()) => {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 19))
  d.setUTCDate(d.getUTCDate() + ((4 - d.getUTCDay() + 7) % 7))
  if (d <= now) d.setUTCDate(d.getUTCDate() + 7)
  return d
}
