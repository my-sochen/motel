// Beta label appearance and motion.
function showInventoryLabel(bar,text,overlayLayer=0,part3=false) {
 if(!bar?.isConnected)return;
 const sibling=bar.nextElementSibling;
 for(const prior of [bar.querySelector(':scope > .motel-inventory-label'),sibling?.matches('.motel-inventory-label')?sibling:null,part3?bar.parentElement?.querySelector(':scope > .motel-part3-item-label'):null]){
  if(prior){prior.getAnimations().forEach(animation=>animation.cancel());prior.remove();}
 }
 if(bar.hidden||!text||(part3&&!bar.offsetParent))return;
 const label=bar.ownerDocument.createElement('span');
 label.className='motel-inventory-label';label.dir='rtl';label.setAttribute('aria-hidden','true');label.textContent=text;
 const aboveBar=part3?`z-index:8;bottom:${bar.offsetParent.clientHeight-bar.offsetTop+8}px;`:overlayLayer?`z-index:${overlayLayer};bottom:calc(var(--chapter-inventory-height,74px) + 8px);`:'z-index:2;bottom:calc(100% + 8px);';
 label.style.cssText=aboveBar+'position:absolute;left:50%;transform:translateX(-50%);box-sizing:border-box;display:grid;place-items:center;width:max-content;min-width:71px;max-width:calc(100% - 16px);height:28px;padding:0 3px;border:1px solid #695751;border-radius:9px;background:linear-gradient(165deg,#25201f,#181515);box-shadow:0 3px 8px #0008;color:#e6ddd6;white-space:nowrap;pointer-events:none;font:700 13.5px/1 "Motel Inventory Label",system-ui,sans-serif';
 if(part3){label.classList.add('motel-part3-item-label');bar.parentElement.append(label);}
 else if(overlayLayer)bar.after(label);else bar.append(label);
 if(bar.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches){setTimeout(()=>label.remove(),1500);return;}
 const animation=label.animate([
  {opacity:0,transform:'translate(-50%,6px)',offset:0},
  {opacity:1,transform:'translate(-50%,0)',offset:.10,easing:'linear'},
  {opacity:1,transform:'translate(-50%,0)',offset:.91},
  {opacity:0,transform:'translate(-50%,2px)',offset:1},
 ],{duration:1650,fill:'both'});
 animation.finished.then(()=>label.remove(),()=>label.remove());
}

// The game handles each click as before. Read the resulting selection, never set it here.
const fontURL=new URL('./motel-inventory-roots.ttf',import.meta.url).href;
const documents=new WeakSet();
const frames=new WeakSet();
const time=fn=>setTimeout(fn,0);
function seeCameraDock(root){
 const direct=root?.querySelector('#inventoryDock');
 if(direct)return direct;
 for(const node of root?.querySelectorAll('*')??[]){
  if(node.shadowRoot){const found=seeCameraDock(node.shadowRoot);if(found)return found;}
 }
}
function onGameClick(event){
 const hit=event.composedPath().find(el=>typeof el.matches==='function'&&el.matches('button'));
 if(!hit||hit.disabled)return;
 const dock=hit.closest('.ms-bar,.arrival-inventory,#inventoryDock,#bag.inventory');
 if(!dock||dock.hidden||dock.inert)return;
 if(dock.matches('.arrival-inventory')){
  if(event.type==='pointerup'&&(!event.isPrimary||event.pointerType!=='touch'))return;
  const outer=event.composedPath().find(el=>typeof el.matches==='function'&&el.matches('.forest-game-surface'))?.shadowRoot??hit.getRootNode();
  time(()=>{
   if(dock.isConnected)return;
   const next=seeCameraDock(outer);
   if(next?.isConnected&&!next.hidden)showInventoryLabel(next,'מסרטה',91);
  });
  return;
 }
 if(event.type!=='click')return;
 if(dock.matches('.ms-bar')){
  const item=hit.dataset.item;
  const name=item==='cable'?'כבל חשמל':hit.getAttribute('aria-label');
  if(!name||!['umbrella','gear','note','cable'].includes(item))return;
  const root=dock.getRootNode();
  const fresh=()=>dock.querySelector(`[data-item="${item}"]`);
  const selected=()=>fresh()?.matches('.ms-sel');
  const expanded=()=>fresh()?.getAttribute('aria-expanded')==='true';
  const guide=()=>root.querySelector('.ms-overlay')?.hidden===false;
  const before=selected(),beforeNote=expanded(),beforeGuide=guide();
  time(()=>{
   if(item==='note'){
    if(expanded()!==beforeNote)showInventoryLabel(dock,expanded()?name:null,49);
   }else if(selected()!==before){
    showInventoryLabel(dock,selected()?name:null,root.querySelector('.ms-modal:not([hidden])')?49:0);
   }else if(item==='umbrella'&&!beforeGuide&&guide())showInventoryLabel(dock,name,49);
  });
 }else if(dock.id==='inventoryDock'){
  const before=hit.getAttribute('aria-expanded');
  time(()=>{const after=hit.getAttribute('aria-expanded');if(before!==after)showInventoryLabel(dock,after==='true'?'מסרטה':null,91);});
 }else if(hit.id==='action-choose-statue'||hit.id==='action-activate-device'){
  // Part 3 already provides the canonical item names as its inventory titles.
  const before=hit.getAttribute('aria-pressed'),name=hit.title;
  if(!name)return;
  if(hit.id==='action-choose-statue'){
   const update=()=>{
    const after=dock.querySelector('#action-choose-statue')?.getAttribute('aria-pressed');
    if(after==null||before===after)return;
    observe.disconnect();clearTimeout(stop);
    showInventoryLabel(dock,after==='true'?name:null,0,true);
   };
   const observe=new MutationObserver(update);
   const stop=setTimeout(()=>observe.disconnect(),350);
   observe.observe(dock,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
   time(update);
  }else{
   // Use starts a cinematic immediately. Remove any lingering visual label without changing the action or its accessible name.
   showInventoryLabel(dock,null,0,true);
  }
 }
}
function mountLabels(doc){
 if(!doc||documents.has(doc))return;
 documents.add(doc);
 const Win=doc.defaultView;
 if(doc.fonts&&Win?.FontFace){
  const font=new Win.FontFace('Motel Inventory Label',`url(${JSON.stringify(fontURL)})`,{weight:'700'});
  doc.fonts.add(font);font.load().catch(()=>doc.fonts.delete(font));
 }
 doc.addEventListener('click',onGameClick,true);
 doc.addEventListener('pointerup',onGameClick,true);
}
mountLabels(document);
// Part 3 has its own same-origin document. Reject other iframe sources.
function watchPart3(root){
 for(const frame of root.querySelectorAll('iframe')){
  if(frames.has(frame)||frame.getAttribute('src')!=='./part3-demo-play-b2.html')continue;
  frames.add(frame);
  const mount=()=>{try{const doc=frame.contentDocument;if(doc?.URL!=='about:blank')mountLabels(doc);}catch{}};
  frame.addEventListener('load',mount);mount();
 }
}
const surfaces=new WeakSet();
function scan(){
 for(const host of document.querySelectorAll('.forest-game-surface')){
  if(surfaces.has(host))continue;
  surfaces.add(host);
  const connect=()=>{
   if(!host.isConnected)return;
   if(!host.shadowRoot){requestAnimationFrame(connect);return;}
   const root=host.shadowRoot;
   new MutationObserver(()=>watchPart3(root)).observe(root,{childList:true,subtree:true});
   watchPart3(root);
  };
  connect();
 }
}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
