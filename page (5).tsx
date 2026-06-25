import Link from "next/link";
import { services, vehicleTypes } from "@/lib/site";

const displayServices = services.filter((service) => ["exterior-detail", "essential-detail", "premium-detail", "dripped-out-detail", "ceramic-coatings", "maintenance-plans"].includes(service.slug));

export function PricingTable() {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-white/5 text-slate-300">
            <tr>
              <th className="p-5 font-black uppercase tracking-[.16em]">Package</th>
              {vehicleTypes.map((vehicle) => (
                <th className="p-5 font-black uppercase tracking-[.16em]" key={vehicle.id}>{vehicle.label}</th>
              ))}
              <th className="p-5 font-black uppercase tracking-[.16em]">Book</th>
            </tr>
          </thead>
          <tbody>
            {displayServices.map((service) => (
              <tr key={service.slug} className="border-t border-white/10 align-top">
                <td className="p-5">
                  <Link href={`/services/${service.slug}`} className="font-black text-white hover:text-sky-300">{service.name}</Link>
                  <p className="mt-2 max-w-xs leading-6 text-slate-400">{service.shortDescription}</p>
                </td>
                {vehicleTypes.map((vehicle) => (
                  <td className="p-5 text-2xl font-black text-white" key={vehicle.id}>${service.prices[vehicle.id]}</td>
                ))}
                <td className="p-5"><Link href="/quote" className="rounded-full bg-sky-400 px-4 py-2 text-xs font-black text-slate-950">Quote</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
