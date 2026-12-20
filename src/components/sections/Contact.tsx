"use client";
import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import SocialIcons from "@/components/ui/SocialIcons";
import { gym } from "@/data/gym";
import { openStatus, todayIndex, weekHours } from "@/lib/hours";

const MAPS_QUERY = encodeURIComponent("F-7 Markaz Islamabad");

export default function Contact() {
  const nowMs = useSyncExternalStore(
    (onChange) => { const t = setInterval(onChange, 60000); return () => clearInterval(t); },
    () => Math.floor(Date.now() / 60000),
    () => null,
  );
  const now = nowMs === null ? null : new Date(nowMs * 60000);
  const status = now ? openStatus(now) : null;
  const today = now ? todayIndex(now) : -1;

  return (
    <section id="contact" className="bg-iron py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading eyebrow="Contact & Location" title="Find the District" description="Drop in for a tour, call to book your free trial, or message us with questions." />
        <p className="mt-4 inline-block border border-line px-3 py-1.5 text-xs font-semibold tracking-wider text-muted uppercase">Demonstration contact details</p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="border border-line bg-card p-7">
            <ul className="space-y-5">
              <li className="flex gap-4">
                <MapPin size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />
                <div><h3 className="font-semibold tracking-wider text-white uppercase">Address</h3><p className="mt-1 text-muted">{gym.address}</p></div>
              </li>
              <li className="flex gap-4">
                <Phone size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />
                <div><h3 className="font-semibold tracking-wider text-white uppercase">Phone</h3>
                  <a href={gym.phoneHref} className="mt-1 inline-flex min-h-11 items-center text-muted transition-colors hover:text-accent-light">{gym.phone}</a></div>
              </li>
              <li className="flex gap-4">
                <Mail size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />
                <div><h3 className="font-semibold tracking-wider text-white uppercase">Email</h3>
                  <a href={`mailto:${gym.email}`} className="mt-1 inline-flex min-h-11 items-center break-all text-muted transition-colors hover:text-accent-light">{gym.email}</a></div>
              </li>
            </ul>
            <div className="mt-7 border-t border-line pt-6">
              <h3 className="flex flex-wrap items-center gap-3 font-semibold tracking-wider text-white uppercase">
                <Clock size={20} aria-hidden="true" className="text-accent-light" /> Opening Hours
                {status && (
                  <span className={`inline-flex items-center gap-2 px-3 py-1 text-[11px] font-bold tracking-wider uppercase ${status.open ? "bg-emerald-500/15 text-emerald-400" : "bg-accent/15 text-red-400"}`}>
                    <span aria-hidden="true" className={`h-2 w-2 rounded-full ${status.open ? "bg-emerald-400" : "bg-red-400"}`} />
                    {status.message}
                  </span>
                )}
              </h3>
              <table className="mt-4 w-full table-fixed text-sm">
                <caption className="sr-only">Opening hours for each day of the week</caption>
                <tbody>
                  {weekHours.map((d, i) => (
                    <tr key={d.day} className={i === today ? "bg-accent/10 font-semibold text-white" : "text-muted"}>
                      <th scope="row" className="py-2 pr-2 text-left font-medium">{d.day}{i === today ? <span className="ml-2 text-[11px] font-bold tracking-wider text-accent-light uppercase">Today</span> : null}</th>
                      <td className="py-2 text-right">{d.label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-7 border-t border-line pt-6">
              <h3 className="mb-4 font-semibold tracking-wider text-white uppercase">Follow Us</h3>
              <SocialIcons label="IRON DISTRICT social links (demo)" />
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden border border-line">
            <Image src="/images/gym-interior.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="flex items-center gap-2 font-display text-3xl tracking-wide text-white"><MapPin size={24} aria-hidden="true" className="text-accent-light" /> F-7 Markaz, Islamabad</p>
              <p className="mt-2 text-sm text-white/80">Demo location preview — open the live map for directions.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 bg-accent px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent-dark">
                  <Navigation size={16} aria-hidden="true" /> Get Directions
                </a>
                <a href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center border border-white/50 px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:border-accent hover:text-accent-light">
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
