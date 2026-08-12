export function hashString(s:string){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).toUpperCase()}
const classes=["SIGNAL ARCHITECT","NIGHT SHIPPER","CODE NOMAD","SYSTEM BUILDER","SUNSET SHIPPER","WAVE MAKER","STACK SURFER","PROTOCOL PIRATE"];
export function builderSignal(seed:string){const h=hashString(seed||"goa");return{id:`HH26-GOA-${h.slice(-2)}`,className:classes[parseInt(h.slice(0,4),16)%classes.length]}}
