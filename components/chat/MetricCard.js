import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function MetricCard({ icon: Icon, label, value, note, accent }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/6 p-4 shadow-xl shadow-slate-950/10 backdrop-blur-xl transition transform hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/8">
      <div className="mb-5 flex items-center justify-between">
        <div className={`rounded-2xl bg-gradient-to-br ${accent} p-3 shadow-lg shadow-slate-950/20`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <ArrowUpRight className="h-4 w-4 text-slate-400" />
      </div>
      <p className="text-sm text-slate-400">{label}</p>
      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white">{value}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">{note}</p>
    </div>
  );
}
