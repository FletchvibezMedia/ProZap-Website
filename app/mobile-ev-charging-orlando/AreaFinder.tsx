"use client";
import {useState} from "react";
import {Phone,Search,MapPin} from "lucide-react";

const airports=["MCO","Orlando International Airport","Lake Eola","Downtown Orlando"];
const parks=["Disney Springs","Walt Disney World"];
const places=[...airports,...parks];
const normalize=(s:string)=>s.toLowerCase().replace(/\bsaint\b/g,"st").replace(/[^a-z0-9]/g,"");

function guide(name:string){
 if(["Windermere","Celebration",...parks].includes(name))return ["windermere-celebration","Windermere & Celebration"];
 if(["Heathrow","Lake Mary"].includes(name))return ["lake-mary-heathrow","Lake Mary & Heathrow"];
 if(["Orlando","Lake Nona",...airports].includes(name))return ["orlando","Orlando"];
 return null;
}
function tip(name:string){
 if(airports.slice(0,2).includes(name))return "Share the garage or lot, level, row and clearance signs. Dispatch must confirm airport access.";
 if(parks.includes(name))return "Give the property name, parking section and row. Tell dispatch if an attendant controls entry.";
 if(["Heathrow","Windermere","Celebration"].includes(name))return "Share the visitor entrance and tell dispatch if a gate or security desk controls access.";
 return "Have a street address or nearby landmark ready. In a garage, include your level, row and height limit.";
}

export default function AreaFinder({cities}:{cities:string[]}){
 const [query,setQuery]=useState("");
 const [selected,setSelected]=useState("");
 const all=[...cities,...places];
 const key=normalize(query);
 const matches=key?all.filter(n=>normalize(n).includes(key)):[];
 const choice=selected||matches.find(n=>normalize(n)===key)||"";
 const local=guide(choice);
 function choose(n:string){setQuery(n);setSelected(n)}
 return <div className="pzFind" id="find-area">
  <h1>Mobile EV charging in Greater Orlando</h1>
  <label htmlFor="area-search">Where’s your EV?</label>
  <div className="pzField"><Search size={18}/><input id="area-search" type="search" placeholder="City or landmark, e.g. MCO" autoComplete="off" maxLength={65} value={query} onChange={e=>{setQuery(e.target.value);setSelected("")}}/></div>
  {query&&<button className="pzReset" type="button" onClick={()=>choose("")}>Clear search</button>}
  {!choice&&<div className="pzChips">{(query?matches:["Orlando","MCO","Disney Springs","Lake Mary"]).map(n=><button key={n} type="button" onClick={()=>choose(n)}>{n}</button>)}</div>}
  <div aria-live="polite">
   {choice?<div className="pzResult"><strong>{choice}</strong><p>{tip(choice)}</p>{local&&<a href={"/emergency-ev-charging-"+local[0]}>{local[1]} access guide</a>}</div>:query&&!matches.length?<p>Not listed? You may still be in range. Call with your exact location for a coverage check.</p>:null}
  </div>
  <p>Dispatch confirms access, driving distance and availability. <a href="/pricing#estimate">Estimate travel costs</a></p>
  <div className="pzActions"><a href="tel:+14076862539"><Phone size={16}/>Call dispatch</a><a href="/#request"><MapPin size={16}/>Share location</a></div>
  <details><summary>All {cities.length} communities</summary><div className="pzChips">{cities.map(n=><button key={n} type="button" onClick={e=>{choose(n);const panel=e.currentTarget.closest("details");if(panel)panel.open=false;document.getElementById("find-area")?.scrollIntoView({block:"start"});document.getElementById("area-search")?.focus({preventScroll:true})}}>{n}</button>)}</div></details>
  <p>Beyond 50 travel miles? Dispatch reviews each request individually.</p>
 </div>
}