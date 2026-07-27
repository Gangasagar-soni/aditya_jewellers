import { Helmet } from "react-helmet-async";
import { MapPin, Navigation } from "lucide-react";
import { site } from "../lib/site";
export default function Location() {
  const key = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY;
  const query = encodeURIComponent(site.mapQuery);
  const src = key
    ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${query}`
    : `https://www.google.com/maps?q=${query}&output=embed`;
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  return (
    <section className="section location">
      <Helmet>
        <title>Our Location | Aditya Jewellers</title>
      </Helmet>
      <p className="eyebrow">Our showroom</p>
      <h1>Come see the sparkle</h1>
      <p>
        <MapPin /> {site.address}
      </p>
      <iframe
        title="Showroom location"
        src={src}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <a className="button" target="_blank" rel="noreferrer" href={dir}>
        <Navigation /> Get directions
      </a>
    </section>
  );
}
