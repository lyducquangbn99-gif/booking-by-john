import { handle } from '@/lib/game-server';
export function POST(request: Request) { return handle(request, 'auth/logout'); }
