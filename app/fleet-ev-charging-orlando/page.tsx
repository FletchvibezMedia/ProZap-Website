import type {Metadata} from "next";
const title="Mobile Fleet EV Charging in Orlando";
const description="Plan mobile DC charging for Orlando fleets, dealerships, properties and events. Request a site visit for temporary charging or support during charger downtime.";
export const metadata:Metadata={title,description,alternates:{canonical:"/fleet-ev-charging-orlando"},openGraph:{title,description,url:"/fleet-ev-charging-orlando",images:["/prozap-fleet-banner.webp"]},twitter:{card:"summary_large_image",title,description,images:["/prozap-fleet-banner.webp"]}};
const draft="mailto:Prozap2025@gmail.com?subject=Commercial%20EV%20charging&body="+encodeURIComponent("Company and contact:\nSite address and access:\nVehicles and connectors:\nCurrent charge and target range:\nPreferred dates and departure times:\nCallback number:");
export default function Fleet(){return <main className="pzNew">
<header><a href="/"><img src="/prozap-logo-transparent.webp" alt="ProZap"/></a><a href="/emergency-ev-charging">Roadside help</a></header>
<section><small>Greater Orlando · Commercial service</small><h1>Mobile EV charging for fleets and events.</h1>
<p>A charger goes offline. A rental comes back nearly empty. A vehicle needs range before the next shift. ProZap brings DC fast charging to your lot so your team can plan around departures.</p>
<div className="pzLinks"><a href={draft}>Prepare a fleet inquiry</a><a href="tel:+14076862539">Call 407-686-2539</a></div></section>
<div className="pzTiles"><article><h2>Fleet & rental lots</h2><p>Start with the vehicles leaving first. Send their charge levels, required mileage and departure times so dispatch can assess what fits in your service window.</p></article>
<article><h2>Dealership inventory</h2><p>Get a compatible EV ready for a test drive or handoff without sending staff across town. Identify the vehicle, charge port and an accessible parking space.</p></article>
<article><h2>Properties & events</h2><p>Planning a demo day or covering a temporary charger outage? Share the site entrance, parking layout and access hours so we can review van clearance and vehicle spacing.</p></article></div>
<section><small>Before a visit</small><h2>Plan the charging window</h2><p>The mobile unit delivers up to 30 kW. Actual power depends on the vehicle and battery. Dispatch confirms compatibility, capacity, scheduling and pricing before a visit. Opening the email template does not reserve a van.</p><div className="pzLinks"><a href="/pricing#range">Estimate range</a><a href="/mobile-ev-charging-orlando#find-area">Check coverage</a></div></section>
<footer><a href="/">ProZap home</a><a href={draft}>Email commercial dispatch</a></footer></main>}