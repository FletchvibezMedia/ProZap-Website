"use client";
import {useEffect} from "react";

export default function SiteMetrics(){
 useEffect(()=>{
  if(location.hostname!=="prozapev.com" || navigator.doNotTrack==="1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
  const w=window as Window & {dataLayer?:unknown[]};
  const queue=w.dataLayer ??= [];
  function tag(...args:unknown[]){ if(args.length) queue.push(arguments); }
  if(!document.getElementById("pz-metrics")){
   tag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
   tag("js",new Date());
   tag("config","G-EQWZH7BV21",{page_location:location.origin+location.pathname,allow_google_signals:false,allow_ad_personalization_signals:false});
   const script=document.createElement("script");
   script.id="pz-metrics";
   script.async=true;
   script.src="https://www.googletagmanager.com/gtag/js?id=G-EQWZH7BV21";
   document.head.appendChild(script);
  }
  function click(e:MouseEvent){
   if(!(e.target instanceof Element)) return;
   const link=e.target.closest("a")?.getAttribute("href");
   if(link?.startsWith("tel:")) tag("event","dispatch_call_tap");
   else if(link?.endsWith("#request")) tag("event","request_open");
  }
  function draft(){tag("event","dispatch_draft_open");}
  document.addEventListener("click",click,true);
  window.addEventListener("pz-draft",draft);
  return ()=>{document.removeEventListener("click",click,true);window.removeEventListener("pz-draft",draft);};
 },[]);
 return null;
}
