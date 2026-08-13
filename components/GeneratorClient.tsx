"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import Link from "next/link";
import {motion} from "framer-motion";
import {ArrowLeft,Download,ImagePlus,Move,RefreshCw,Share2,Wand2,ZoomIn,ZoomOut} from "lucide-react";
import {builderSignal} from "@/lib/signal";
import {FrameStyle,renderFrame} from "@/lib/render";

type Props={mode:"single"|"team"};

export default function GeneratorClient({mode}:Props){
const canvas=useRef<HTMLCanvasElement>(null),file=useRef<HTMLInputElement>(null);
const [imgs,setImgs]=useState<HTMLImageElement[]>([]),[previews,setPreviews]=useState<string[]>([]),[style,setStyle]=useState<FrameStyle>("SUN"),[zoom,setZoom]=useState(1),[x,setX]=useState(0),[y,setY]=useState(0),[name,setName]=useState(""),[stack,setStack]=useState(""),[busy,setBusy]=useState(false),[drag,setDrag]=useState<{x:number;y:number}|null>(null);
const signal=builderSignal(`${name}|${stack}|${mode}`);

const load=useCallback(async(f:File)=>{
let b:Blob=f;
if(f.type==="image/heic"||/\.hei[cf]$/i.test(f.name)){const m=await import("heic2any");const v=await m.default({blob:f,toType:"image/jpeg",quality:.9});b=Array.isArray(v)?v[0]:v}
const u=URL.createObjectURL(b),im=new Image();
im.onload=()=>{setImgs(p=>mode==="single"?[im]:[...p,im].slice(0,3));setPreviews(p=>mode==="single"?[u]:[...p,u].slice(0,3))};im.src=u;
},[mode]);

const choose=async(list:FileList|null)=>{if(!list)return;setBusy(true);try{for(const f of Array.from(list).slice(0,mode==="single"?1:3))await load(f)}catch(e){console.error(e);alert("Image could not be read. Try JPG, PNG, WebP or HEIC.")}finally{setBusy(false)}};

const draw=useCallback(()=>{if(canvas.current)renderFrame({canvas:canvas.current,image:imgs[0]||null,style,signalId:signal.id,builderClass:signal.className,name,stack,photoTransform:{x,y,scale:zoom},teamImages:mode==="team"?imgs:[]})},[imgs,style,signal.id,signal.className,name,stack,x,y,zoom,mode]);
useEffect(()=>{draw()},[draw]);

const download=()=>{if(!canvas.current||!imgs.length)return;const a=document.createElement("a");a.download=`HH-Goa-2026-${signal.id}.png`;a.href=canvas.current.toDataURL("image/png");a.click()};
const share=()=>window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Built somewhere between the palms, the sea and a little Goa chaos. 🌴⚡
My Hacker House Goa 2026 signal is ready. — ${signal.id} Drop the photo. Move the frame. Ship the signal.
#FrameInGoa #HackerHouse`)}`,"_blank","noopener,noreferrer");
const reset=()=>{setX(0);setY(0);setZoom(1);setStyle("SUN")};

const pointerDown=(e:React.PointerEvent<HTMLDivElement>)=>{if(mode==="team"||!imgs[0])return;e.currentTarget.setPointerCapture(e.pointerId);const r=e.currentTarget.getBoundingClientRect();const sx=1080/r.width;setDrag({x:e.clientX-x/sx,y:e.clientY-y/sx})};
const pointerMove=(e:React.PointerEvent<HTMLDivElement>)=>{if(!drag)return;const r=e.currentTarget.getBoundingClientRect();const sx=1080/r.width;setX((e.clientX-drag.x)*sx);setY((e.clientY-drag.y)*sx)};

return <main className="min-h-screen bg-[var(--deep)] text-[var(--paper)]">
<header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(4,61,42,.94)] backdrop-blur flex items-center justify-between px-4 md:px-8 py-4">
<Link href="/" className="inline-flex items-center gap-2 font-black"><ArrowLeft size={18}/> HH / GOA <span className="text-[var(--pink)]">26</span></Link>
<span className="hidden md:block mono text-[10px]">GOA · INDIA · 28—31 OCT 2026</span>
<Link href={mode==="single"?"/team":"/create"} className="border border-[var(--yellow)] text-[var(--yellow)] px-3 py-2 text-xs font-black">{mode==="single"?"TEAM MODE":"SINGLE MODE"}</Link>
</header>

<div className="max-w-[1500px] mx-auto p-4 md:p-8">
<div className="mb-8 flex gap-3 items-center justify-start flex-wrap">
{[["DROP","upload","Prepare"],["MOVE","editor","Transform"],["SHIP","export","Share"]].map(([label,id,action],i)=>(
<div key={id} className={`flex items-center gap-2 text-xs font-black ${imgs.length>(i-1)?"opacity-100":"opacity-40"}`}>
<div className={`w-8 h-8 border-2 grid place-items-center ${imgs.length>i?"bg-[var(--yellow)] text-[var(--ink)] border-[var(--yellow)]":"border-white/20 text-white/40"}`}>{i+1}</div>
<span className="hidden sm:inline">{label}</span>
{i<2&&<div className="hidden sm:block w-6 h-px bg-white/20"/>}
</div>
))}
</div>

<div className="grid lg:grid-cols-[340px_1fr] gap-6">
<aside className="border border-white/15 bg-[#063f2b] p-5 md:p-6 lg:sticky lg:top-24 lg:h-fit">
<div className="mono text-[10px] text-[var(--yellow)]">FRAME BUILDER / {mode.toUpperCase()}</div>
<h1 className="display text-6xl mt-4">MAKE<br/><span className="text-[var(--pink)]">YOURS.</span></h1>

<label className="block text-xs text-white/60 mt-7">NAME
<input value={name} onChange={e=>setName(e.target.value)} placeholder="YOUR NAME" className="mt-1 w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--yellow)]"/></label>
<label className="block text-xs text-white/60 mt-4">STACK / ROLE
<input value={stack} onChange={e=>setStack(e.target.value)} placeholder="BUILD / DESIGN / AI" className="mt-1 w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--yellow)]"/></label>

<button id="upload" onClick={()=>file.current?.click()} className="w-full mt-7 bg-[var(--yellow)] text-[var(--ink)] p-4 font-black flex justify-center gap-2 shadow-[6px_6px_0_var(--pink)]"><ImagePlus size={19}/>{mode==="team"?"ADD 2–3 PHOTOS":"ADD MY PHOTO"}<input ref={file} hidden type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple={mode==="team"} onChange={e=>choose(e.target.files)}/></button>

<div className="mt-8"><div className="mono text-[10px] text-white/50 mb-3">VISUAL SYSTEM</div><div className="grid grid-cols-2 gap-2">{(["SUN","TIDE","GRID","CIRCUIT","BOLD"] as FrameStyle[]).map(s=><button key={s} onClick={()=>setStyle(s)} className={`p-3 border text-xs font-black ${style===s?"border-[var(--yellow)] bg-[var(--yellow)] text-[var(--ink)]":"border-white/15 hover:border-[var(--pink)]"}`}>{s}</button>)}</div></div>

{mode==="single"&&<div className="mt-8"><div className="mono text-[10px] text-white/50 mb-3 flex gap-2"><Move size={13}/> DRAG PHOTO</div><div className="flex gap-2"><button onClick={()=>setZoom(z=>Math.max(.65,z-.1))} className="border border-white/15 p-3"><ZoomOut size={16}/></button><button onClick={()=>setZoom(z=>Math.min(1.7,z+.1))} className="border border-white/15 p-3"><ZoomIn size={16}/></button><button onClick={reset} className="border border-white/15 p-3"><RefreshCw size={16}/></button></div></div>}

<div className="mt-7 flex gap-2 flex-wrap">{previews.map((p,i)=><img key={p} src={p} alt={`Builder ${i+1}`} className="w-16 h-16 object-cover border-2 border-[var(--pink)]"/>)}</div>
<div className="mt-8 border-t border-white/10 pt-5"><div className="mono text-[10px] text-white/50">YOUR SIGNAL</div><b className="text-[var(--yellow)]">{signal.id}</b><div className="text-white/70 text-xs">{signal.className}</div></div>
</aside>

<section id="editor">
<div className="flex justify-between mb-4"><div><div className="mono text-[10px] text-[var(--yellow)]">LIVE CANVAS</div><div className="text-white/60 text-xs">Drag directly on the artwork.</div></div><span className="mono text-[10px] text-white/40">1080 × 1080</span></div>
<motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.55}} className="relative bg-[#08261c] p-3 md:p-8 border border-white/10 select-none touch-none" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={()=>setDrag(null)} onPointerCancel={()=>setDrag(null)}><div className="absolute right-6 top-5 z-10 text-[var(--yellow)] opacity-60 pointer-events-none">☼</div><div className="absolute left-5 bottom-5 z-10 text-[var(--pink)] opacity-60 pointer-events-none">≈</div>
<canvas ref={canvas} className="w-full aspect-square block"/>
{!imgs.length&&<button onClick={()=>file.current?.click()} className="absolute inset-10 border-2 border-dashed border-[var(--yellow)]/70 bg-[rgba(4,61,42,.78)] flex flex-col items-center justify-center gap-3 hover:bg-[rgba(4,61,42,.9)] transition"><Wand2 className="text-[var(--pink)]" size={38}/><span className="display text-4xl md:text-6xl">DROP<br/>YOUR PHOTO</span><span className="mono text-xs text-white/60">CLICK OR DRAG IMAGE HERE</span></button>}
{busy&&<div className="absolute inset-0 bg-black/50 grid place-items-center mono text-[var(--yellow)]">BUILDING SIGNAL...</div>}
</motion.div>
<div id="export" className="grid sm:grid-cols-2 gap-3 mt-4"><button onClick={download} disabled={!imgs.length} className="bg-[var(--yellow)] text-[var(--ink)] py-4 font-black flex justify-center gap-2 disabled:opacity-30"><Download size={18}/> DOWNLOAD 1080×1080 PNG</button><button onClick={share} disabled={!imgs.length} className="bg-[var(--pink)] text-white py-4 font-black flex justify-center gap-2 disabled:opacity-30"><Share2 size={18}/> SHARE TO X</button></div>
</section></div></div></main>
}
