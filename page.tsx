"use client";

import { useMemo, useState } from "react";
import { addOns, corePackages, site, vehicleTypes, type VehicleId } from "@/lib/site";

export function QuoteCalculator() {
  const [vehicle, setVehicle] = useState<VehicleId>("sedan");
  const [pkg, setPkg] = useState(corePackages[3]?.slug ?? corePackages[0].slug);
  const [selected, setSelected] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const service = corePackages.find((item) => item.slug === pkg) ?? corePackages[0];
  const addOnTotal = addOns.filter((item) => selected.includes(item.id)).reduce((sum, item) => sum + item.price, 0);
  const total = useMemo(() => service.prices[vehicle] + addOnTotal, [service, vehicle, addOnTotal]);
  const vehicleLabel = vehicleTypes.find((item) => item.id === vehicle)?.label ?? "Vehicle";
  const message = encodeURIComponent(
    `Hi Dripped Auto Detailing, I would like a quote. Vehicle type: ${vehicleLabel}. Package: ${service.name}. Add-ons: ${selected.length ? addOns.filter((item) => selected.includes(item.id)).map((item) => item.name).join(", ") : "None"}. Estimated total: $${total}. Notes: ${notes || "None"}`,
  );

  return (
    <div className="glass overflow-hidden rounded-[2rem] p-5 md:p-7">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_.8fr]">
        <label className="block">
          <span className="text-sm font-bold text-slate-300">Vehicle type</span>
          <select
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300"
            value={vehicle}
            onChange={(event) => setVehicle(event.target.value as VehicleId)}
          >
            {vehicleTypes.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-bold text-slate-300">Package</span>
          <select
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300"
            value={pkg}
            onChange={(event) => setPkg(event.target.value)}
          >
            {corePackages.map((item) => (
              <option key={item.slug} value={item.slug}>{item.name}</option>
            ))}
          </select>
        </label>

        <div className="rounded-[1.5rem] bg-sky-400 p-5 text-slate-950 shadow-[0_0_55px_rgba(56,189,248,.22)]">
          <p className="text-sm font-black uppercase tracking-[.16em]">Estimated total</p>
          <p className="mt-2 text-5xl font-black">${total}</p>
          <p className="mt-2 text-sm font-bold opacity-80">Starting estimate before inspection.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {addOns.map((item) => {
          const active = selected.includes(item.id);
          return (
            <label key={item.id} className={`cursor-pointer rounded-2xl border p-4 transition ${active ? "border-sky-300 bg-sky-400/10" : "border-white/10 bg-slate-950/50 hover:border-sky-300/50"}`}>
              <span className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 accent-sky-400"
                  checked={active}
                  onChange={(event) => setSelected(event.target.checked ? [...selected, item.id] : selected.filter((id) => id !== item.id))}
                />
                <span>
                  <span className="block font-black text-white">{item.name} +${item.price}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-400">{item.description}</span>
                </span>
              </span>
            </label>
          );
        })}
      </div>

      <label className="mt-6 block">
        <span className="text-sm font-bold text-slate-300">Vehicle notes</span>
        <textarea
          className="mt-2 min-h-24 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300"
          placeholder="Example: black truck, pet hair, stains, ceramic coating question, apartment parking, etc."
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a href={`${site.smsHref}?&body=${message}`} className="rounded-full bg-white px-7 py-4 text-center font-black text-slate-950 transition hover:bg-sky-100">
          Text This Quote
        </a>
        <a href={site.phoneHref} className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white transition hover:border-sky-300">
          Call {site.phone}
        </a>
        <p className="text-sm leading-6 text-slate-400">Estimates can change with size, condition, excessive soil, pet hair, stains, oxidation, or special requests.</p>
      </div>
    </div>
  );
}
