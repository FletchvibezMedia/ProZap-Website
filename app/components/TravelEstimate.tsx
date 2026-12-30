"use client";
import {useState} from "react";

export default function TravelEstimate(){
 const [miles,setMiles]=useState(30);
 const extra=Math.max(0,miles-30)*2;
 return <section id="estimate" className="rate-section" style={{scrollMarginTop:90}}>
  <div className="rate-heading"><span>Orlando mobile EV charging</span><h2>What will the van trip cost?</h2>
  <p>Use driving miles from our dispatch base on L B McLeod Road in Orlando. Dispatch confirms exact mileage. This estimates the charging van call only, not a 12V jump-start.</p></div>
  <div style={{maxWidth:740,margin:"auto",background:"linear-gradient(125deg,#172522,#0b1213)",border:"1px solid #384b40",borderRadius:22,padding:"clamp(18px,4vw,36px)",lineHeight:1.55}}>
   <label htmlFor="trip">Driving distance · <strong style={{color:"#ceff29"}}>{miles}{miles===51?"+":""} miles</strong></label>
   <input id="trip" type="range" min="0" max="51" value={miles} aria-valuetext={miles===51?"Over 50 miles":miles+" miles"} onChange={e=>setMiles(Number(e.target.value))} style={{display:"block",width:"100%",height:44,accentColor:"#ceff29"}}/>
   <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{[15,30,40,50,51].map(n=><button key={n} type="button" aria-pressed={n===miles} onClick={()=>setMiles(n)} style={{minHeight:44,padding:"0 12px",border:"1px solid #506453",borderRadius:14,cursor:"pointer",background:n===miles?"#ceff29":"#111b1c",color:n===miles?"#071000":"white"}}>{n===51?"Over 50":n+" mi"}</button>)}</div>
   <div aria-live="polite" aria-atomic="true" style={{marginTop:18}}>
    <strong style={{fontSize:"1.5rem",color:"#ceff29"}}>{miles>50?"Dispatch review required":"$"+(139+extra)+" before charging & tax"}</strong>
    <p>{miles>50?"Call to check availability and mileage charges beyond 50 miles.":"$139 service call + $"+extra+" travel. The first 30 miles are included."}</p>
   </div>
   <p style={{margin:"12px 0",color:"#d1dbd7"}}>Charging adds a $50–$75 minimum session fee. Actual session costs may be higher. Tax and any after-hours or emergency surcharge are extra.</p>
   <a href="tel:+14076862539" style={{color:"#ceff29",textDecoration:"underline"}}>Confirm with dispatch · 407-686-2539</a>
  </div>
 </section>
}
