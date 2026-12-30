"use client";
import {useRef,useState} from "react";
import {Maximize2,X} from "lucide-react";

const shots=[
 ["/prozap-charger.webp","Inside the van","ProZap’s mobile DC fast charger and equipment"],
 ["/prozap-fleet-banner.webp","The van","ProZap mobile charging van beside an EV"],
 ["/prozap-30-mile-service-area.webp","Coverage","Orlando service map showing the first 30 miles"]
];
export default function FleetViewer(){
 const dialog=useRef<HTMLDialogElement>(null);
 const [active,setActive]=useState(0);
 function open(index:number){setActive(index);dialog.current?.showModal()}
 return <div className="pzViewer">
  {shots.slice(0,2).map(([src,label,alt],i)=><button type="button" key={src} aria-label={"Enlarge: "+label} onClick={()=>open(i)}>
    <img src={src} alt={alt} loading="lazy"/><span><Maximize2 size={15}/>{label}</span>
  </button>)}
  <dialog ref={dialog} aria-label="ProZap fleet and coverage" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
   <button type="button" aria-label="Close gallery" onClick={()=>dialog.current?.close()}><X/></button>
   <img src={shots[active][0]} alt={shots[active][2]}/>
   <div>{shots.map(([,label],i)=><button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}>{label}</button>)}</div>
  </dialog>
 </div>
}