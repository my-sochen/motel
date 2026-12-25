export function mountPart3(root,{onReady,onComplete,onAction,onError,initiallyMuted}){
 const style=document.createElement('style');style.textContent=`
  .chapter-run{position:absolute;inset:var(--chapter-controls-height,48px) 0 0;background:#080808}
  iframe{width:100%;height:100%;border:0;display:block}.credit{position:absolute;z-index:3;top:6px;left:50%;transform:translateX(-50%);max-width:95%;width:max-content;color:#e0f2e1;background:#1a271eee;border:1px solid #869b84;border-radius:6px;font:14px/1.4 Arial,sans-serif;padding:6px 12px;text-align:center;pointer-events:none}
  iframe[hidden],.end[hidden]{display:none}
  .end{position:absolute;inset:0 0 var(--chapter-ending-footer-height,70px);display:grid;place-content:center;justify-items:center;gap:clamp(12px,3dvh,28px);padding:12px;color:#f0ebdf;background:#080808;text-align:center}
  .end img{display:block;width:min(68vw,314px);height:auto;max-height:30dvh;object-fit:contain}
  .end h2{font:700 clamp(19px,4dvh,28px)/1.2 Arial,sans-serif;margin:0}
  .end h2:focus{outline:none}
 `;
 const wrap=document.createElement('div');wrap.className='chapter-run';
 const frame=document.createElement('iframe');frame.title='המוטל: המפעל הנטוש';frame.src='./part3-demo-play-b2.html';frame.allow='autoplay';
 const credit=document.createElement('div');credit.className='credit';credit.dir='rtl';credit.setAttribute('role','status');credit.hidden=true;
 const ending=document.createElement('section');ending.className='end';ending.dir='rtl';ending.hidden=true;ending.setAttribute('aria-labelledby','part3-finish-title');
 const picture=new Image();picture.src='./part3-demo-syringe.webp';picture.alt='המזרק';picture.width=314;picture.height=134;
 const heading=document.createElement('h2');heading.id='part3-finish-title';heading.tabIndex=-1;heading.textContent='הפרק הושלם';
 ending.append(picture,heading);
 wrap.append(frame,credit,ending);root.replaceChildren(style,wrap);
 let active=true,muted=initiallyMuted,timer=0,queued=Promise.resolve(),complete=false;
 const setMuted=value=>{muted=value;frame.contentWindow?.postMessage({source:'motel-demo-shell',kind:'mute',value},location.origin);};
 const show=text=>{clearTimeout(timer);credit.textContent=text;credit.hidden=false;timer=setTimeout(()=>{credit.hidden=true;},3800);};
 const describe=({coins=0,points=0})=>[coins>0?(coins===1?'מטבע אחד':`${coins.toLocaleString('he-IL')} מטבעות`):'',points>0?(points===1?'נקודה אחת':`${points.toLocaleString('he-IL')} נקודות`):''].filter(Boolean).join(' + ');
 const message=e=>{
  if(!active||e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.source!=='motel-part3-demo')return;
  if(e.data.kind==='ready'){setMuted(muted);onReady();return;}
  if(e.data.kind==='error'){onError();return;}
  if(e.data.kind!=='event'||!['red','green','cross'].includes(e.data.action))return;
  const action=e.data.action;
  queued=queued.then(async()=>{
   if(!active||complete)return;
   try{
    const result=await onAction(action);
    if(!active)return;
    if(action==='cross'&&result.complete){complete=true;frame.inert=true;frame.hidden=true;credit.hidden=true;ending.hidden=false;onComplete();heading.focus({preventScroll:true});const amount=describe(result);if(amount)show(`נוספו ${amount}`);}
    else { const amount=describe(result);show(amount?`נוספו ${amount}`:result.duplicate?'היהלום הזה כבר זוכה לחשבון':'היהלום נמצא'); }
   }catch{if(active)show('הפעולה לא נשמרה בדמו');}
  });
 };
 window.addEventListener('message',message);frame.addEventListener('load',()=>setMuted(muted));
 return {setMuted,destroy(){active=false;clearTimeout(timer);window.removeEventListener('message',message);root.replaceChildren();}};
}
