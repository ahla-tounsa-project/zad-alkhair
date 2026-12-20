(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const CACHE_KEY='zad-hadith-library-published-v1';
 const PAGE_SIZE=100;
 const state={rows:[],category:'all',query:'',loading:false,offline:false};
 const list=$('zad-hadith-list'),status=$('zad-hadith-status'),search=$('zad-hadith-search'),filter=$('zad-hadith-category'),reload=$('zad-hadith-reload');
 if(!list||!status||!search||!filter||!reload)return;

 function readCache(){
  try{const raw=localStorage.getItem(CACHE_KEY);const parsed=raw?JSON.parse(raw):[];return Array.isArray(parsed)?parsed.filter(x=>x&&x.status==='published'):[]}
  catch(_){return []}
 }
 function writeCache(rows){
  try{localStorage.setItem(CACHE_KEY,JSON.stringify(rows.slice(0,1000)))}catch(_){}
 }
 function node(tag,className,text){
  const el=document.createElement(tag);
  if(className)el.className=className;
  if(text!==undefined)el.textContent=String(text);
  return el;
 }
 let supabaseLibraryPromise=null;
 function loadSupabaseLibrary(){
  if(window.supabase?.createClient)return Promise.resolve();
  if(supabaseLibraryPromise)return supabaseLibraryPromise;
  supabaseLibraryPromise=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.80.0/dist/umd/supabase.min.js';
   script.onload=resolve;
   script.onerror=()=>{supabaseLibraryPromise=null;reject(new Error('تعذّر تحميل مكتبة الاتصال.'))};
   document.head.appendChild(script);
  });
  return supabaseLibraryPromise;
 }
 function render(){
  list.replaceChildren();
  const q=state.query.trim().toLocaleLowerCase('ar');
  const rows=state.rows.filter(row=>{
   if(state.category!=='all'&&row.category!==state.category)return false;
   if(!q)return true;
   return [row.hadith_text,row.narrator,row.source,row.reference,row.grade]
    .some(value=>String(value||'').toLocaleLowerCase('ar').includes(q));
  });
  if(!rows.length){
   list.append(node('p','zad-hadith-empty',state.offline?'لا توجد أحاديث محفوظة على هذا الجهاز بعد. اتصل بالإنترنت لتحميل المكتبة.':'ما فماش أحاديث منشورة تطابق البحث حالياً.'));
   return;
  }
  rows.forEach(row=>{
   const card=node('article','zad-hadith-card');
   const text=node('p','zad-hadith-text',row.hadith_text);
   card.append(text);
   const meta=node('div','zad-hadith-meta');
   if(row.narrator)meta.append(node('span','', 'الراوي: '+row.narrator));
   meta.append(node('span','', 'المصدر: '+row.source));
   if(row.reference)meta.append(node('span','', 'المرجع: '+row.reference));
   meta.append(node('span','', 'الدرجة: '+row.grade));
   card.append(meta);
   list.append(card);
  });
 }
 async function load(){
  if(state.loading)return;
  state.loading=true;reload.disabled=true;status.textContent='جاري تحميل الأحاديث المنشورة…';
  try{
   await loadSupabaseLibrary();\n   const cfg=window.ZAD_SUPABASE_CONFIG;
   if(!cfg?.url||!cfg?.publishableKey||!window.supabase?.createClient)throw new Error('Supabase client unavailable');
   const client=window.supabase.createClient(cfg.url,cfg.publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
   const {data,error}=await client.from('hadith_library')
    .select('id,hadith_text,narrator,source,reference,grade,category,status,created_at')
    .eq('status','published').order('created_at',{ascending:false}).limit(PAGE_SIZE);
   if(error)throw error;
   state.rows=Array.isArray(data)?data:[];
   state.offline=false;writeCache(state.rows);
   status.textContent='الأحاديث المنشورة: '+state.rows.length+' — لا تظهر هنا إلا المواد التي اجتازت المراجعة والنشر.';
  }catch(error){
   state.rows=readCache();state.offline=true;
   status.textContent=state.rows.length
    ?'تعذّر الاتصال. تعرض النسخة المحفوظة سابقاً على هذا الجهاز.'
    :'تعذّر تحميل المكتبة. تثبّت من الاتصال أو من إعداد قاعدة البيانات.';
  }finally{
   state.loading=false;reload.disabled=false;render();
  }
 }
 search.addEventListener('input',()=>{state.query=search.value;render()});
 filter.addEventListener('change',()=>{state.category=filter.value;render()});
 reload.addEventListener('click',load);
 load();
})();