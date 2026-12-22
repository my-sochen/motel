// Applies the same shared frame to the independently loaded preview chapters.
import {mountInventoryFrame} from './inventory-frame.js';
const dockSelector='.ms-bar,.arrival-inventory,.inventory-dock';
const seen=new WeakSet();
function observeSurface(root){
 if(seen.has(root))return;seen.add(root);
 const refresh=()=>{
  for(const dock of root.querySelectorAll(dockSelector))if(!dock.querySelector(':scope > .motel-kit-frame'))mountInventoryFrame(dock);
  for(const child of root.children)if(child.shadowRoot)observeSurface(child.shadowRoot);
 };
 const observer=new MutationObserver(()=>{if(!root.host.isConnected){observer.disconnect();return;}refresh();});
 observer.observe(root,{childList:true,subtree:true});refresh();
}
const pending=new WeakSet();
function scan(){
 for(const host of document.querySelectorAll('.space-game,.forest-game-surface')){
  if(host.shadowRoot){observeSurface(host.shadowRoot);continue;}
  if(pending.has(host))continue;
  pending.add(host);
  // The isolated root is created when its on-demand chapter import is ready.
  const wait=()=>{if(!host.isConnected)return;if(host.shadowRoot){observeSurface(host.shadowRoot);return;}setTimeout(wait,50);};
  wait();
 }
}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
