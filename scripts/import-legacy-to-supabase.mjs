// One-time import of supplied JSON snapshots. Preserves raw snapshots and imports
// normalized identities, season summaries, bout ledger rows and team event scores.
// Run from patriots_audit after applying the SQL migration. Keys are server-side only.
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd(), base=path.join(root,'data');
const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
if(!url||!key)throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in a private terminal session.');
const read=n=>JSON.parse(fs.readFileSync(path.join(base,n),'utf8'));
const stats=read('active-roster-stats-2026-12-21.json'), history=read('wrestler-career-history.json'), provenance=read('data-provenance.json');
const headers={apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'};
async function request(table,rows,conflict){if(!rows.length)return;const qs=conflict?`?on_conflict=${encodeURIComponent(conflict)}`:'';const r=await fetch(`${url}/rest/v1/${table}${qs}`,{method:'POST',headers,body:JSON.stringify(rows)});if(!r.ok)throw new Error(`${table}: ${r.status} ${await r.text()}`);}
async function get(table,select='*'){const r=await fetch(`${url}/rest/v1/${table}?select=${encodeURIComponent(select)}`,{headers:{apikey:key,Authorization:`Bearer ${key}`}});if(!r.ok)throw new Error(`${table} read: ${r.status} ${await r.text()}`);return r.json();}
const seasonLabel=stats.season||'2026-27';await request('seasons',[{label:seasonLabel}],'label');
const roster=[...(stats.boysRoster||[]).map(x=>({...x,division:'boys'})),...(stats.girlsRoster||[]).map(x=>({...x,division:'girls'}))];
const people=new Map(), profileAliases=new Map();
for(const x of roster){const name=String(x.name||'').trim();if(name){const k=`${x.division}:${name.toLowerCase()}`;people.set(k,{legacy_key:k,full_name:name,division:x.division,active:true});}}
for(const [k,p] of Object.entries(history.profiles||{})){const name=String(p.name||'').trim();if(!name)continue;const division=['boys','girls'].includes(p.division)?p.division:'unknown';const existing=[...people.values()].find(x=>x.full_name.toLowerCase()===name.toLowerCase()&&x.division===division);if(existing)profileAliases.set(k,existing.legacy_key);else{people.set(k,{legacy_key:k,full_name:name,division,active:true,source_url:p.sourceUrl||null});profileAliases.set(k,k);}}
await request('wrestlers',[...people.values()],'legacy_key');
const wrestlers=await get('wrestlers','id,legacy_key,full_name'), wrestlerByKey=new Map(wrestlers.map(x=>[x.legacy_key,x.id]));
const seasons=await get('seasons','id,label'), seasonByLabel=new Map(seasons.map(x=>[x.label,x.id]));const currentSeasonId=seasonByLabel.get(seasonLabel);
const assignments=[];
for(const x of roster){const name=String(x.name||'').trim(),division=x.division,k=`${division}:${name.toLowerCase()}`,id=wrestlerByKey.get(k);if(!id)continue;const m=String(x.record||'').match(/^(\d+)\s*-\s*(\d+)$/);assignments.push({wrestler_id:id,season_id:currentSeasonId,team_level:division==='girls'?'girls_coop':'other',weight_class:x.weight&&x.weight!=='—'?String(x.weight):null,record_wins:m?+m[1]:null,record_losses:m?+m[2]:null,source_url:division==='boys'?stats.sources?.boys:stats.sources?.girls,verification_status:'source_verified'});}
await request('roster_assignments',assignments,'wrestler_id,season_id,team_level');
const parseDate=s=>{const m=String(s||'').match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/);if(!m)return null;let y=+m[3];if(y<100)y+=y>=70?1900:2000;const d=new Date(Date.UTC(y,+m[1]-1,+m[2]));return d.toISOString().slice(0,10);};
const seasonRows=[];for(const p of Object.values(history.profiles||{}))for(const s of p.seasons||[])if(s.seasonLabel)seasonRows.push({label:s.seasonLabel});
await request('seasons', [...new Map(seasonRows.map(x=>[x.label,x])).values()],'label');const allSeasons=await get('seasons','id,label');for(const x of allSeasons)seasonByLabel.set(x.label,x.id);
const boutRows=[];const careerAssignments=[];
for(const [profileKey,p] of Object.entries(history.profiles||{})){const wid=wrestlerByKey.get(profileAliases.get(profileKey)||profileKey);if(!wid)continue;for(let si=0;si<(p.seasons||[]).length;si++){const s=p.seasons[si],sid=seasonByLabel.get(s.seasonLabel);if(sid && s.seasonLabel!==seasonLabel)careerAssignments.push({wrestler_id:wid,season_id:sid,team_level:'other',record_wins:Number.isInteger(s.wins)?s.wins:null,record_losses:Number.isInteger(s.losses)?s.losses:null,source_url:p.sourceUrl||null,verification_status:'unverified'});for(let bi=0;bi<(s.bouts||[]).length;bi++){const b=s.bouts[bi],result=['W','L','D'].includes(String(b.result).toUpperCase())?String(b.result).toUpperCase():'UNK';const method=['PIN','TF','MD','DEC','FOR','DQ','INJ'].includes(String(b.method).toUpperCase())?String(b.method).toUpperCase():'UNK';boutRows.push({legacy_key:`${profileKey}:${si}:${bi}`,wrestler_id:wid,opponent_name:b.opponent||null,bout_date:parseDate(b.date),result,method,score:b.score||null,weight_class:b.weight||null,source_url:p.sourceUrl||null,verification_status:'unverified'});}}
}
await request('roster_assignments',careerAssignments,'wrestler_id,season_id,team_level');
for(let i=0;i<boutRows.length;i+=400)await request('matches',boutRows.slice(i,i+400),'legacy_key');
const eventRows=(stats.tournamentScores||[]).map((e,i)=>({legacy_key:`snapshot:${String(e.event||'event').toLowerCase().replace(/[^a-z0-9]+/g,'-')}:${e.date||'undated'}:${i}`,name:e.event||'Unidentified tournament',event_date:e.date||null,season_id:currentSeasonId,division:/girl/i.test(e.division||'')?'girls':/jv/i.test(e.division||'')?'jv':'boys',competition_period:'unknown',style:'unknown',source_name:e.source||null,source_url:stats.sources?.[Object.keys(stats.sources||{})[i]]||null,verification_status:'source_verified'}));
await request('events',eventRows,'legacy_key');
const savedEvents=await get('events','id,legacy_key');const eventByKey=new Map(savedEvents.map(e=>[e.legacy_key,e.id]));const summaries=[];
for(const [i,e] of (stats.tournamentScores||[]).entries()){const key0=`snapshot:${String(e.event||'event').toLowerCase().replace(/[^a-z0-9]+/g,'-')}:${e.date||'undated'}:${i}`,eventId=eventByKey.get(key0);if(eventId)summaries.push({event_id:eventId,team_name:'Schenectady',team_place:e.place??null,team_points:e.points??null,first_places:e.firsts??null,second_places:e.seconds??null,third_places:e.thirds??null,fourth_places:e.fourths??null,verification_status:'source_verified'});}
await request('event_team_summaries',summaries,'event_id,team_name');
await request('import_batches',[{file_name:'active-roster-stats-2026-12-21.json',source_snapshot:stats,status:'staged',notes:'Snapshot retained; coach review required.'},{file_name:'wrestler-career-history.json',source_snapshot:history,status:'staged',notes:'Bout ledger imported as unverified; dates not parsed remain null.'},{file_name:'data-provenance.json',source_snapshot:provenance,status:'staged',notes:'Provenance policy snapshot.'}],null);
console.log(`Imported ${people.size} wrestler identities, ${assignments.length+careerAssignments.length} season assignments, ${boutRows.length} bout rows, ${eventRows.length} events, and ${summaries.length} team event summaries. All bout rows remain unverified pending coach reconciliation.`);
