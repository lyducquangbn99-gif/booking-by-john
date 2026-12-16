"use client";
import { useEffect, useState } from 'react';
import { playMove, type Cell, type Outcome } from '@/lib/classic-game';
import { gameCopy } from '@/lib/game-copy';
type Session = { configured: boolean; authenticated: boolean; providers: string[] };
type Game = { board: Cell[]; outcome: Outcome; id?: string; version?: number };
export default function ClassicGame({ locale }: { locale: string }) {
  const c = gameCopy[locale];
  const [session, setSession] = useState<Session>({ configured: false, authenticated: false, providers: [] });
  const [game, setGame] = useState<Game>({ board: Array(9).fill(''), outcome: 'playing' });
  const [ranked, setRanked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState('');
  const [invitation, setInvitation] = useState('');
  const [leaders, setLeaders] = useState<{ alias: string; points: number; games: number }[]>([]);
  const [leaderError, setLeaderError] = useState(false);
  useEffect(() => {
    let cancelled = false;
    fetch('/api/games/session', { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(data => { if (!cancelled) { setSession(data); if(location.search.includes('auth_error')) setMessage(c.error); } }).catch(() => { if (!cancelled) setMessage(c.error); }).finally(() => { if (!cancelled) setLoaded(true); });
    
    return () => { cancelled = true; };
  }, [c.error]);
  async function refresh() {
    setLeaderError(false);
    try { const r = await fetch('/api/games/leaderboard', { cache: 'no-store' }); if (!r.ok) throw new Error(); setLeaders(await r.json()); } catch { setLeaderError(true); }
  }
  useEffect(() => {
    if (!session.configured) return;
    let cancelled = false;
    fetch('/api/games/leaderboard', { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(data => { if (!cancelled) setLeaders(data); }).catch(() => { if (!cancelled) setLeaderError(true); });
    return () => { cancelled = true; };
  }, [session.configured]);
  async function post(path: string, body: unknown) {
    const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(); return r.json();
  }
  async function start() {
    setBusy(true); setMessage('');
    try { if (session.authenticated) { setGame(await post('/api/games/play', { action: 'start' })); setRanked(true); } else { setGame({ board: Array(9).fill(''), outcome: 'playing' }); setRanked(false); } } catch { setMessage(c.error); } finally { setBusy(false); }
  }
  async function move(position: number) {
    setBusy(true); setMessage('');
    try {
      const result = ranked ? await post('/api/games/play', { action: 'move', id: game.id, version: game.version, position }) : playMove(game.board, position);
      setGame(result);
      if (ranked && result.outcome !== 'playing') { setMessage(c.saved); await refresh(); }
    } catch { setMessage(c.error); } finally { setBusy(false); }
  }
  async function login(provider: string) { setBusy(true); try { const data = await post('/api/auth/login', { provider, locale }); window.location.assign(data.url); } catch { setMessage(c.error); setBusy(false); } }
  async function logout() { setBusy(true); try { await post('/api/auth/logout', {}); setSession(s => ({ ...s, authenticated: false })); setRanked(false); setGame({ board: Array(9).fill(''), outcome: 'playing' }); } catch { setMessage(c.error); } finally { setBusy(false); } }
  async function invite() {
    const url = `${window.location.origin}/${locale}/toolbox/game`;
    try { if (navigator.share) await navigator.share({ title: 'BYJ', text: c.share, url }); else { await navigator.clipboard.writeText(url); setMessage(c.copied); } }
    catch (error) { if (!(error instanceof DOMException && error.name === 'AbortError')) setInvitation(url); }
  }
  const button = 'min-h-12 rounded-lg border border-border-subtle bg-bg-card px-5 py-2 font-semibold disabled:opacity-50';
  return <div className="space-y-8"><p>{c.rules}</p><div className="grid gap-8 lg:grid-cols-2"><section className="rounded-2xl border border-border-subtle bg-bg-card p-5 sm:p-8">
    <p className="text-sm text-text-secondary">{ranked ? c.ranked : c.practice}</p><h2 aria-live="polite" className="my-4 text-2xl font-bold">{busy ? c.busy : c[game.outcome]}</h2>
    <div className="grid max-w-sm grid-cols-3 gap-2" aria-label={c.title}>{game.board.map((cell,i) => <button key={i} type="button" disabled={busy || !!cell || game.outcome !== 'playing'} aria-label={`${c.cell} ${i+1}: ${cell || '—'}`} onClick={() => move(i)} className="aspect-square rounded-xl border-2 border-border-subtle bg-bg-primary text-4xl font-bold text-ocean-blue focus-visible:outline-2 focus-visible:outline-accent-orange">{cell || <span aria-hidden="true">·</span>}</button>)}</div>
    <div className="mt-6 flex flex-wrap gap-3"><button className={button} disabled={busy || !loaded} onClick={start}>{c.start}</button><button className={button} onClick={invite}>{c.invite}</button></div><p role="status" className="mt-3 text-sm">{message}</p>{invitation && <label className="grid gap-2">{c.inviteFallback}<input readOnly className="w-full rounded border p-2" value={invitation} onFocus={e => e.target.select()} /></label>}
  </section><section className="space-y-5"><p className="text-sm text-text-secondary">{c.privacy}</p>{!loaded ? <p>{c.busy}</p> : !session.configured ? null : session.authenticated ? <div><p>{c.signedIn}</p><button className={button} disabled={busy} onClick={logout}>{c.logout}</button></div> : <div className="flex flex-wrap gap-3">{session.providers.map(provider => <button key={provider} className={button} disabled={busy} onClick={() => login(provider)}>{c.login} {provider === 'twitter' ? 'X' : provider === 'google' ? 'Google' : 'Facebook'}</button>)}</div>}
    <h2 className="text-2xl font-bold">{c.leaderboard}</h2>{!session.configured ? <p>{c.unavailable}</p> : <>{leaderError ? <p role="alert">{c.error}</p> : !leaders.length ? <p>{c.empty}</p> : <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr><th>#</th><th>{c.player}</th><th>{c.points}</th></tr></thead><tbody>{leaders.map((entry,i) => <tr key={entry.alias} className="border-t border-border-subtle"><td className="py-3">{i+1}</td><td>{entry.alias}</td><td>{entry.points}</td></tr>)}</tbody></table></div>}<button className={button} onClick={refresh}>{c.refresh}</button></>}
  </section></div></div>;
}
