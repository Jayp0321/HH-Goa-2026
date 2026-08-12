export type FrameStyle="SUN"|"TIDE"|"GRID"|"CIRCUIT"|"BOLD";
const txt=(c:CanvasRenderingContext2D,v:string,x:number,y:number,s:number,col:string,font="700",align:CanvasTextAlign="left")=>{c.fillStyle=col;c.font=`${font} ${s}px Arial Black, Arial, sans-serif`;c.textAlign=align;c.textBaseline="middle";c.fillText(v,x,y)};
const fit=(c:CanvasRenderingContext2D,v:string,max:number,s:number,font="900")=>{let size=s;while(size>12){c.font=`${font} ${size}px Arial Black, Arial, sans-serif`;if(c.measureText(v).width<=max)return size;size-=1}return 12};
function cover(c:CanvasRenderingContext2D,img:HTMLImageElement,x:number,y:number,w:number,h:number,t={x:0,y:0,scale:1}){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,r=Math.max(w/iw,h/ih)*t.scale,dw=iw*r,dh=ih*r;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(img,x+(w-dw)/2+t.x,y+(h-dh)/2+t.y,dw,dh);c.restore()}
function base(c:CanvasRenderingContext2D){c.fillStyle="#075A3B";c.fillRect(0,0,1080,1080);c.fillStyle="#032F24";c.fillRect(28,28,1024,1024)}
function header(c:CanvasRenderingContext2D){txt(c,"HH / GOA",64,72,54,"#FFF6DF","900");txt(c,"26",344,72,54,"#FF2B88","900");txt(c,"GOA · INDIA · 28—31 OCT 2026",64,116,19,"#FFD72E","700")}
export function renderFrame(a:{canvas:HTMLCanvasElement;image:HTMLImageElement|null;style:FrameStyle;signalId:string;builderClass:string;name?:string;stack?:string;photoTransform?:{x:number;y:number;scale:number};teamImages?:HTMLImageElement[]}){
 const c=a.canvas.getContext("2d");if(!c)throw Error("Canvas unavailable");const W=1080,H=1080;c.canvas.width=W;c.canvas.height=H;base(c);header(c);
 const photo={x:105,y:185,w:870,h:625};
 if(a.style==="SUN"){c.fillStyle="#FFD72E";c.beginPath();c.arc(900,210,150,0,Math.PI*2);c.fill();c.strokeStyle="#FF2B88";c.lineWidth=6;c.beginPath();c.arc(900,210,185,0,Math.PI*2);c.stroke()}
 if(a.style==="TIDE"){c.strokeStyle="#FF2B88";c.lineWidth=7;for(let y=240;y<850;y+=90){c.beginPath();for(let x=0;x<=W;x+=18){const yy=y+Math.sin(x/42)*13;x===0?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}}
 if(a.style==="GRID"){c.strokeStyle="rgba(255,215,46,.18)";c.lineWidth=2;for(let i=70;i<1010;i+=55){c.beginPath();c.moveTo(i,160);c.lineTo(i,1000);c.stroke();c.beginPath();c.moveTo(70,i);c.lineTo(1010,i);c.stroke()}}
 if(a.style==="CIRCUIT"){c.strokeStyle="#FFD72E";c.lineWidth=5;for(let i=0;i<6;i++){const y=205+i*120;c.beginPath();c.moveTo(70,y);c.lineTo(180,y);c.lineTo(235,y+50);c.lineTo(400,y+50);c.stroke();c.fillStyle="#FF2B88";c.beginPath();c.arc(70,y,7,0,Math.PI*2);c.fill()}}
 if(a.style==="BOLD"){
   c.fillStyle="#FF2B88";c.fillRect(0,0,W,145);c.fillStyle="#FFD72E";c.fillRect(0,930,W,150);
   txt(c,"HH / GOA",58,62,52,"#FFF6DF","900");txt(c,"26",335,62,52,"#FFD72E","900");txt(c,"GOA · INDIA · 28—31 OCT 2026",58,108,19,"#FFF6DF","700");
   c.strokeStyle="#FFD72E";c.lineWidth=8;c.strokeRect(72,175,936,625);
 }
 const imgs=(a.teamImages||[]).filter(Boolean);if(imgs.length>1){const gap=10,w=(photo.w-gap*(imgs.length-1))/imgs.length;imgs.forEach((im,i)=>cover(c,im,photo.x+i*(w+gap),photo.y,w,photo.h,{x:0,y:0,scale:1}))}else if(a.image){cover(c,a.image,photo.x,photo.y,photo.w,photo.h,a.photoTransform)}else{c.fillStyle="#043D2A";c.fillRect(photo.x,photo.y,photo.w,photo.h);txt(c,"DROP YOUR PHOTO",540,500,52,"#FFF6DF","900","center")}
 c.strokeStyle="#FFD72E";c.lineWidth=8;c.strokeRect(photo.x,photo.y,photo.w,photo.h);
 c.fillStyle="#FF2B88";c.fillRect(105,825,500,82);const cls=(a.builderClass||"BUILDER").toUpperCase().slice(0,24);txt(c,cls,125,866,fit(c,cls,455,30),"#FFF6DF","900");
 c.fillStyle="#FFD72E";c.fillRect(625,825,350,82);const id=(a.signalId||"HH26-GOA").toUpperCase();txt(c,id,645,866,fit(c,id,310,30),"#07140F","900");
 const name=(a.name||"BUILD IN GOA").trim().toUpperCase().slice(0,24);const role=(a.stack||"BUILDER").trim().toUpperCase().slice(0,22);
 txt(c,name,75,963,fit(c,name,620,40),"#FFF6DF","900");txt(c,`${role} · ${id}`,75,1007,17,"#FFD72E","700");txt(c,"#FRAMEINGOA",1000,1007,17,"#FF2B88","700","right");
 return c.canvas;
}
