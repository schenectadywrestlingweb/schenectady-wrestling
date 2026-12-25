import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const cfg=window.PATRIOTS_BACKEND_CONFIG||{};
if(!cfg.url||!cfg.publishableKey) { console.info('Patriots cloud gallery awaits Supabase configuration.'); }
else {
  const supabase=createClient(cfg.url,cfg.publishableKey);
  const grid=document.getElementById('media-gallery-grid');
  if(grid){
    const {data,error}=await supabase.from('photo_assets').select('id,caption,category,public_url,storage_bucket,storage_path,created_at').eq('status','approved').order('created_at',{ascending:false}).limit(60);
    if(!error&&data?.length){
      grid.replaceChildren();
      for(const photo of data){
        const url=photo.public_url||(photo.storage_bucket==='patriots-gallery'?supabase.storage.from('patriots-gallery').getPublicUrl(photo.storage_path).data.publicUrl:'');
        if(!url)continue;
        const article=document.createElement('article');article.className='glass-card rounded-2xl overflow-hidden border-t-4 border-t-violet-500 media-card';article.dataset.mediaCat=photo.category||'team';
        const img=document.createElement('img');img.src=url;img.alt=photo.caption||'Schenectady Patriots team photograph';img.loading='lazy';img.className='aspect-video w-full object-cover bg-slate-900';
        const body=document.createElement('div');body.className='p-4 space-y-1';const date=document.createElement('div');date.className='text-[10px] font-extrabold uppercase tracking-widest text-violet-300';date.textContent=photo.created_at?new Date(photo.created_at).toLocaleDateString():'Team photo';const title=document.createElement('h3');title.className='font-display text-lg font-bold uppercase text-white';title.textContent=photo.caption||'Patriots Wrestling';body.append(date,title);article.append(img,body);grid.append(article);
      }
      if(!grid.children.length)grid.innerHTML='<p class="text-sm text-slate-400">No approved photos have been published yet.</p>';
    }
  }
}
