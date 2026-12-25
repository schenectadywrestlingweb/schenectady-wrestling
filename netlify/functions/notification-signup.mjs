import { randomBytes } from 'node:crypto';
const reply=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
export async function handler(event){
  if(event.httpMethod!=='POST')return reply(405,{error:'Method not allowed'});
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY,resend=process.env.RESEND_API_KEY;
  if(!url||!key||!resend||!process.env.RESEND_FROM_EMAIL)return reply(503,{error:'Email confirmation is not configured yet.'});
  let x;try{x=JSON.parse(event.body||'{}')}catch{return reply(400,{error:'Invalid request'});}
  const email=String(x.email||'').trim().toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||x.consent!==true)return reply(400,{error:'Enter a valid email and agree to receive youth program updates.'});
  const token=randomBytes(24).toString('hex'), unsubscribeToken=randomBytes(24).toString('hex');
  const r=await fetch(`${url}/rest/v1/notification_subscriptions?on_conflict=email`,{method:'POST',headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({email,youth:true,consented_at:new Date().toISOString(),confirmed_at:null,confirmation_token:token,unsubscribe_token:unsubscribeToken,unsubscribed_at:null})});
  if(!r.ok)return reply(502,{error:'Could not save your preference. Please try again.'});
  const base=(process.env.URL||'https://schenectadywrestling.com').replace(/\/$/,'');
  const confirmUrl=`${base}/.netlify/functions/notification-confirm?token=${encodeURIComponent(token)}`;const unsubscribeUrl=`${base}/.netlify/functions/notification-unsubscribe?token=${encodeURIComponent(unsubscribeToken)}`;
  const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${resend}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.RESEND_FROM_EMAIL,to:[email],subject:'Confirm Schenectady Youth Wrestling email updates',html:`<p>Please confirm that you want to receive Schenectady Youth Wrestling updates.</p><p><a href="${confirmUrl}">Confirm email subscription</a></p><p><a href=\"${unsubscribeUrl}\">Cancel this subscription</a></p>`})});
  if(!sent.ok)return reply(502,{error:'Your preference was saved but the confirmation email could not be sent. Please try again later.'});
  return reply(200,{ok:true,message:'Check your email and confirm your youth wrestling subscription.'});
}
