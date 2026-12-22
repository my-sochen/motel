export function mountPart3(root,{onReady,onComplete,onAction,onError,initiallyMuted}){
 const style=document.createElement('style');style.textContent=`
  .chapter-run{position:absolute;inset:var(--chapter-controls-height,48px) 0 0;background:#080808}
  iframe{width:100%;height:100%;border:0;display:block}.credit{position:absolute;z-index:3;top:6px;left:50%;transform:translateX(-50%);max-width:95%;width:max-content;color:#e0f2e1;background:#1a271eee;border:1px solid #869b84;border-radius:6px;font:14px/1.4 Arial,sans-serif;padding:6px 12px;text-align:center;pointer-events:none}
  .chapter-run[data-done=true] iframe{height:calc(100% - var(--chapter-ending-footer-height,70px))}
 `;
 const wrap=document.createElement('div');wrap.className='chapter-run';
 const frame=document.createElement('iframe');frame.title='המוטל: פרק 3';frame.src='./part3-demo-play-b1.html';frame.allow='autoplay';
 const credit=document.createElement('div');credit.className='credit';credit.dir='rtl';credit.setAttribute('role','status');credit.hidden=true;
 wrap.append(frame,credit);root.replaceChildren(style,wrap);
 let active=true,muted=initiallyMuted,timer=0,queued=Promise.resolve(),complete=false;
 const setMuted=value=>{muted=value;frame.contentWindow?.postMessage({source:'motel-demo-shell',kind:'mute',value},location.origin);};
 const show=text=>{clearTimeout(timer);credit.textContent=text;credit.hidden=false;timer=setTimeout(()=>{credit.hidden=true;},3800);};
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
    if(action==='cross'&&result.complete){complete=true;wrap.dataset.done='true';frame.inert=true;credit.hidden=true;onComplete();}
    else show(result.credited>0?`נוספו ${result.credited} מטבעות לארנק`:'היהלום הזה כבר זוכה לחשבון');
   }catch{if(active)show('הפעולה לא נשמרה בארנק ההדגמה');}
  });
 };
 window.addEventListener('message',message);frame.addEventListener('load',()=>setMuted(muted));
 return {setMuted,destroy(){active=false;clearTimeout(timer);window.removeEventListener('message',message);root.replaceChildren();}};
}
