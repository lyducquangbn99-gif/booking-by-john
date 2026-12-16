import { cookies } from 'next/headers';
import { randomBytes, createHash } from 'node:crypto';
import { playMove } from './classic-game';

const origin = 'https://www.bookingbyjohnly.com';
const json = (data: unknown, status = 200) => Response.json(data, {status, headers:{'Cache-Control':'private, no-store'}});
const fail = (status: number) => json({error:true},status);
const options = { secure:true, httpOnly:true, sameSite:'lax' as const, path:'/' };
const tokenName = '__Host-byj-game';
const flowName = '__Host-byj-flow';

export async function handle(req: Request, path: string) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const providers = ['google','facebook','twitter'].filter(p => process.env.BYJ_GAME_PROVIDERS?.split(',').includes(p));
  const jar = await cookies();
  const token = jar.get(tokenName)?.value;
  if(req.method==='POST' && (req.headers.get('origin')!==origin || req.headers.get('content-type')!=='application/json')) return fail(403);
  if(!url || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || !key || !secret || !providers.length)
    return path==='games/session' ? json({configured:false,authenticated:false,providers:[]}) : fail(503);

  async function api(endpoint:string, body?:unknown, access?:string) {
    const db = endpoint.startsWith('/rest/');
    const headers:Record<string,string> = {apikey:(db?secret:key)!, 'Content-Type':'application/json'};
    if(access) headers.Authorization='Bearer '+access;
    else if(db && secret!.startsWith('ey')) headers.Authorization='Bearer '+secret;
    const res=await fetch(url!+endpoint,{headers,method:body===undefined?'GET':'POST',body:JSON.stringify(body),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)});
    if(!res.ok) throw new Error('Unavailable');
    return res.status===204 ? null : res.json();
  }
  if(path==='auth/callback'){
    const [verifier,lang]= (jar.get(flowName)?.value || '').split('.');
    jar.delete(flowName);
    const locale=['en','vi','es','it','id'].includes(lang)?lang:'en';
    const target=origin+'/'+locale+'/toolbox/game';
    const code=new URL(req.url).searchParams.get('code');
    try {
      if(!code || !verifier) throw new Error();
      const session=await api('/auth/v1/token?grant_type=pkce',{auth_code:code,code_verifier:verifier});
      if(!session.access_token) throw new Error();
      jar.set(tokenName,session.access_token,{...options,maxAge:Math.min(session.expires_in,3600)});
      return Response.redirect(target,303);
    } catch { return Response.redirect(target+'?auth_error=1',303); }
  }
  try {
    if(path==='auth/logout'){
      jar.delete(tokenName);
      if(token) await api('/auth/v1/logout?scope=local',{},token).catch(()=>null);
      return json({ok:true});
    }
    if(path==='auth/login'){
      const {provider,locale}=await req.json();
      if(!providers.includes(provider)||!['en','vi','it','id','es'].includes(locale)) return fail(400);
      const verifier=randomBytes(48).toString('base64url');
      jar.set(flowName,verifier+'.'+locale,{...options,maxAge:600});
      const query=new URLSearchParams({provider:provider==='twitter'?'x':provider,redirect_to:origin+'/api/auth/callback',code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'s256'});
      return json({url:url+'/auth/v1/authorize?'+query});
    }
    if(path==='games/leaderboard') return json(await api('/rest/v1/rpc/byj_leaderboard',{}));
    const user=token ? await api('/auth/v1/user',undefined,token).catch(()=>null) : null;
    if(path==='games/session') return json({configured:true,authenticated:!!user?.id,providers});
    if(!user?.id) return fail(401);
    const input=await req.json();
    let rows;
    if(input.action==='start') rows=await api('/rest/v1/rpc/byj_start_game',{p_user:user.id});
    else {
      if(input.action!=='move'||!Number.isInteger(input.position)||!Number.isInteger(input.version)) return fail(400);
      const [current]=await api('/rest/v1/byj_game_sessions?user_id=eq.'+encodeURIComponent(user.id));
      if(!current || current.id!==input.id || current.version!==input.version) return fail(409);
      const next=playMove(current.board,input.position);
      rows=await api('/rest/v1/rpc/byj_commit_move',{p_user:user.id,p_id:current.id,p_version:current.version,p_board:next.board,p_outcome:next.outcome});
    }
    if(!rows.length) return fail(409);
    const {id,version,board,outcome}=rows[0];
    return json({id,version,board,outcome});
  } catch(e) { return fail(e instanceof RangeError || e instanceof SyntaxError ? 400 : 503); }
}
