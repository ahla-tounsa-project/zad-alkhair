(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const safe=(key,fallback)=>{try{const value=localStorage.getItem(key);return value===null?fallback:value;}catch(_){return fallback;}};
 const save=(key,value)=>{try{localStorage.setItem(key,String(value));}catch(_){}};
 const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
 const dailyKey='zad-tasbeeh-daily-v1';
 let lastNativeWidgetSync=0;
 function syncNativeWidget(force){
  if(!window.ZadHomeWidget?.update)return;
  const now=Date.now();if(!force&&now-lastNativeWidgetSync<60000)return;lastNativeWidgetSync=now;
  window.ZadHomeWidget.update({dhikr:$('zad-widget-dhikr')?.textContent||'سبحان الله وبحمده',count:String(daily),prayer:$('home-next-name')?.textContent?.trim()||'—',countdown:$('home-next-countdown')?.textContent?.trim()||'—'}).catch(()=>{});
 }

 const goalKey='zad-tasbeeh-goal-v1';
 const goalSelect=$('zad-tasbeeh-goal-select');
 const countEl=$('count');
 let daily=0;
 function loadDaily(){try{const x=JSON.parse(safe(dailyKey,'{}'));daily=x.day===dayKey()?Math.max(0,Number(x.count)||0):0;}catch(_){daily=0;}}
 function saveDaily(){save(dailyKey,JSON.stringify({day:dayKey(),count:daily}));}
 function count(){return Math.max(0,Number(countEl?.textContent)||0);}
 function goal(){return Math.max(1,Number(goalSelect?.value)||100);}
 function renderTasbeeh(){
  const n=count(),g=goal(),pct=Math.min(100,n/g*100);
  const fill=$('zad-tasbeeh-goal-fill'),status=$('zad-tasbeeh-goal-status'),dailyEl=$('zad-tasbeeh-daily-count');
  if(fill)fill.style.width=pct+'%';
  if(status)status.textContent=n>=g?'أحسنت، وصلت لهدفك اليومي. تقبّل الله منك.': 'أنجزت '+n+' من '+g+' تسبيحة.';
  if(dailyEl)dailyEl.textContent=String(daily);
  const w=$('zad-widget-count');if(w)w.textContent=String(daily);
  const wf=$('zad-widget-progress-fill');if(wf)wf.style.width=Math.min(100,daily/g*100)+'%';
  syncNativeWidget(true);
 }
 function dailyDelta(delta){loadDaily();daily=Math.max(0,daily+delta);saveDaily();renderTasbeeh();}
 if(goalSelect){goalSelect.value=safe(goalKey,'100');goalSelect.addEventListener('change',()=>{save(goalKey,goalSelect.value);renderTasbeeh();});}
 const add=$('add'),minus=$('minus'),reset=$('reset');
 add?.addEventListener('click',()=>{dailyDelta(1);setTimeout(renderTasbeeh,0);});
 minus?.addEventListener('click',()=>{if(count()>0)dailyDelta(-1);setTimeout(renderTasbeeh,0);});
 reset?.addEventListener('click',()=>{dailyDelta(-count());setTimeout(renderTasbeeh,0);});
 loadDaily();renderTasbeeh();setTimeout(renderTasbeeh,0);
 const dhikrs=['سبحان الله وبحمده','الحمد لله','لا إله إلا الله','الله أكبر','أستغفر الله','سبحان الله العظيم'];
 const dhikr=$('zad-widget-dhikr');if(dhikr)dhikr.textContent=dhikrs[Math.floor(Date.now()/86400000)%dhikrs.length];
 $('zad-widget-tasbeeh')?.addEventListener('click',()=>document.querySelector('[data-page="tasbeeh"]')?.click());
 $('zad-widget-add')?.addEventListener('click',()=>{if(add)add.click();});
 const prayerName=$('home-next-name'),countdown=$('home-next-countdown');
 const mirrorPrayer=()=>{const p=$('zad-widget-prayer'),c=$('zad-widget-countdown');if(p&&prayerName)p.textContent=prayerName.textContent.trim()||'—';if(c&&countdown)c.textContent=countdown.textContent.trim()||'—';syncNativeWidget(false);};
 mirrorPrayer();syncNativeWidget(true);
 if(window.MutationObserver){const observer=new MutationObserver(mirrorPrayer);if(prayerName)observer.observe(prayerName,{childList:true,subtree:true,characterData:true});if(countdown)observer.observe(countdown,{childList:true,subtree:true,characterData:true});}
 const ideas=[
  'اتصل بقريب أو اسأل عليه واطمئنّ على أحواله.',
  'ساعد في عمل منزلي أو اقضِ حاجة لشخص من العائلة.',
  'قدّم كلمة طيبة أو رسالة تشجيع لشخص يحتاجها.',
  'شارك معلومة نافعة وتثبّت من صحتها قبل نشرها.',
  'أزِل شيئاً مؤذياً من طريق الناس إذا كان ذلك آمناً.',
  'علّم شخصاً مهارة أو معلومة نافعة تعرفها.',
  'ادعُ بالخير لشخص في غيابه.',
  'احفظ وقتك من الأذى والكلام الجارح.',
  'اسقِ نباتاً أو اعتنِ بمكان مشترك.',
  'سامح في أمر يسير وأصلح خلافاً بالكلمة الطيبة.'
 ];
 const list=$('zad-khair-list'),done=$('zad-khair-done');
 const khairStorage='zad-khair-daily-v1';
 function getDone(){try{const x=JSON.parse(safe(khairStorage,'{}'));return x.day===dayKey()&&Array.isArray(x.done)?x.done:[];}catch(_){return [];}}
 function setDone(values){save(khairStorage,JSON.stringify({day:dayKey(),done:values}));}
 function renderKhair(){
  if(!list)return;
  const offset=Math.floor(Date.now()/86400000)%ideas.length,ordered=ideas.slice(offset).concat(ideas.slice(0,offset)),checked=new Set(getDone());
  list.replaceChildren();
  ordered.forEach((idea,index)=>{const id='zad-khair-'+index,label=document.createElement('label'),input=document.createElement('input'),span=document.createElement('span');label.className='zad-khair-item'+(checked.has(idea)?' done':'');input.type='checkbox';input.checked=checked.has(idea);input.addEventListener('change',()=>{const next=new Set(getDone());if(input.checked)next.add(idea);else next.delete(idea);setDone([...next]);renderKhair();});span.textContent=idea;label.append(input,span);list.append(label);});
  if(done)done.textContent=String(checked.size);
 }
 renderKhair();
 $('zad-khair-reset')?.addEventListener('click',()=>{setDone([]);renderKhair();});
})();
