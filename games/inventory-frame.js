// Shared appearance only. Each chapter still owns the actual item buttons and game state.
const frameArt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 389 117"><rect x="2.5" y="2.5" width="384" height="112" rx="17" fill="#080808" stroke="#000" stroke-width="5"/><rect x="8" y="8" width="373" height="101" rx="13" fill="none" stroke="#a4a4a4" stroke-width="1.5"/><rect x="12" y="12" width="365" height="93" rx="9" fill="none" stroke="#535353" stroke-width="1.4"/><path d="M19 19H99V98H19z M110 19H190V98H110z M199 19H279V98H199z M290 19H370V98H290z" fill="#030303" stroke="#858585" stroke-width="1.25"/></svg>`;
const background=`url("data:image/svg+xml,${encodeURIComponent(frameArt)}")`;
const css=`
:is(.ms-bar,.arrival-inventory,.inventory-dock).motel-kit-dock{
 display:flex;align-items:center;justify-content:center;
 padding:0 0 env(safe-area-inset-bottom)!important;border:0!important;border-radius:0;box-shadow:none!important;background:none!important;pointer-events:none;
}
:is(.ms-bar,.arrival-inventory,.inventory-dock).motel-kit-dock[hidden]{display:none!important}
.motel-kit-frame{position:relative;flex:none;width:min(calc(100% - 18px),clamp(220px,59vw,300px),calc((var(--chapter-inventory-height,74px) - env(safe-area-inset-bottom) - 4px) * 3.32));aspect-ratio:389/117;
 background:${background} center/100% 100% no-repeat;pointer-events:none;
}
.motel-kit-dock .motel-kit-frame>button{
 position:absolute!important;left:var(--motel-kit-slot)!important;right:auto!important;top:16.24%!important;bottom:auto!important;width:20.57%;height:69.23%;min-width:0;min-height:0;
 display:grid;place-items:center;margin:0;padding:3px;transform:none;border:0 solid transparent;border-radius:0;box-shadow:none;background:transparent;
}
.motel-kit-frame>button:nth-child(1){--motel-kit-slot:74.55%}
.motel-kit-frame>button:nth-child(2){--motel-kit-slot:51.16%}
.motel-kit-frame>button:nth-child(3){--motel-kit-slot:28.28%}
.motel-kit-frame>button:nth-child(4){--motel-kit-slot:4.88%}
.motel-kit-dock .motel-kit-frame>button:not(:disabled){cursor:pointer;pointer-events:auto}
.motel-kit-dock .motel-kit-frame>button:disabled,.motel-kit-dock[inert] .motel-kit-frame>button{cursor:default;pointer-events:none}
.motel-kit-dock .motel-kit-frame>button:is(.ms-sel,[aria-pressed=true],:focus-visible){outline:1.5px solid #fff;outline-offset:-1.5px}
.motel-kit-dock .motel-kit-frame>button>img{position:absolute;inset:0;margin:auto;display:block;width:85%;height:85%;max-width:51px;max-height:55px;object-fit:contain;object-position:center;transform:none;pointer-events:none}
:is(.arrival-inventory,.inventory-dock).motel-kit-dock .motel-kit-frame>button>img{transform:scale(1.45)}
.motel-kit-dock .motel-kit-frame>button :is(.ms-mag,.inventory-magnifier){pointer-events:none}
.ms-ending-active .ms-bar.motel-kit-dock .motel-kit-frame>button{pointer-events:none}
`;
export function mountInventoryFrame(dock){
 const root=dock.getRootNode(),doc=dock.ownerDocument;
 if(!root.querySelector('style[data-motel-kit]')){
  const style=doc.createElement('style');style.dataset.motelKit='';style.textContent=css;root.append(style);
 }
 dock.classList.add('motel-kit-dock');
 const frame=doc.createElement('div');frame.className='motel-kit-frame';frame.append(...dock.childNodes);dock.append(frame);
 return frame;
}
