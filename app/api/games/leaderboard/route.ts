import { handle } from '@/lib/game-server';
export function GET(request: Request) { return handle(request, 'games/leaderboard'); }
