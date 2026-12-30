"use client";
import {useState} from "react";
export default function RangeTool(){
 const [minutes,time]=useState(20),[kw,power]=useState(15),[eff,efficiency]=useState(3);
 const energy=minutes*kw/60;
 return <section className="pzRange" id="range" aria-labelledby="rangeHeading">
 <div><small>Orlando · Mobile DC charging</small><h2 id="rangeHeading">How much range could I add?</h2>
 <p>Pick a charging time and an average power level. Use your car’s recent miles per kWh if you know it.</p>
 <label>Charging time · {minutes} min<input type="range" min={5} max={60} step={5} value={minutes} onChange={e=>time(+e.target.value)}/></label>
 <label>Average power<select value={kw} onChange={e=>power(+e.target.value)}>{[9,15,20,30].map(n=><option key={n} value={n}>{n} kW{n===30?" · maximum":""}</option>)}</select></label>
 <label>EV efficiency<select value={eff} onChange={e=>efficiency(+e.target.value)}>{[2,2.5,3,3.5,4].map(n=><option key={n} value={n}>{n} mi/kWh</option>)}</select></label></div>
 <div><div aria-live="polite" aria-atomic="true"><small>Illustrative range added</small><strong>≈ {Math.round(energy*eff)} mi</strong><p>{energy.toFixed(1)} kWh at {kw} kW for {minutes} minutes</p></div>
 <p>Assumes constant power before losses. Battery temperature, vehicle limits, traffic and climate control can reduce range. This excludes arrival and setup time. Check your vehicle’s display before driving.</p>
 <a href="/#request">Request charging</a> · <a href="/pricing#estimate">Travel costs</a></div></section>
}