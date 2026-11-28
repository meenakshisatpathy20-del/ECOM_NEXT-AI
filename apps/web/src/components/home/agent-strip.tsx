"use client";

import { ArrowRight, Radio } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { getAgentsToday } from "@/lib/api";
import { useLive } from "@/lib/use-live";

const AGENTS = [
  { name: "Triage", tone: "bg-brand-blue-soft text-brand-blue" },
  { name: "Chaser", tone: "bg-brand-orange-soft text-brand-orange-dark" },
  { name: "Proof", tone: "bg-brand-green-soft text-[#0e6e05]" },
  { name: "Payment", tone: "bg-page text-navy" },
];

/** EcomNext AI on Home: the agents and what they did in the last 24 hours, so the team sees the chasing is handled. */
export function AgentStrip() {
  const { data: s } = useLive(getAgentsToday, 20_000);
  const tiles = [
    { n: s?.read ?? 0, label: "courier messages read", href: "/room" },
    { n: s?.said ?? 0, label: "replies sent in the groups", href: "/room" },
    { n: s?.rejected ?? 0, label: "excuses rejected with proof", href: "/room" },
    { n: s?.promises ?? 0, label: "promises on the clock", href: "/issues" },
    { n: s?.incidentsOpen ?? 0, label: "incidents open", href: "/incidents" },
  ];
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mb-6 overflow-hidden rounded-3xl border border-line bg-gradient-to-r from-[#FFF6EE] via-white to-[#EEF6F1] shadow-[0_6px_20px_rgba(16,24,40,0.06)]"
    >
      <div className="flex flex-wrap items-center gap-3 px-5 pt-4">
        <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-navy text-[12px] font-bold text-white">
          AI
          <motion.span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-white bg-brand-green" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold text-ink">EcomNext AI is working your courier groups</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {AGENTS.map((a) => (
              <span key={a.name} className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${a.tone}`}>
                {a.name}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11.5px] font-semibold text-ink-2 ring-1 ring-line">
              <Radio size={11} /> {s?.bridge ? "Live WhatsApp" : "WhatsApp not linked"}
            </span>
          </div>
        </div>
        <Link href="/room" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0F7A45] px-3.5 py-1.5 text-[13px] font-semibold text-white hover:opacity-90">
          Open Resolve Hub <ArrowRight size={15} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2 px-5 pb-4 pt-3 sm:grid-cols-5">
        {tiles.map((t, k) => (
          <Link key={t.label} href={t.href}>
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * k }} whileHover={{ y: -2 }} className="rounded-2xl bg-white/80 px-3 py-2.5 ring-1 ring-line">
              <p className="font-display text-[22px] font-bold tabular-nums text-navy">{t.n}</p>
              <p className="text-[12px] leading-tight text-muted">{t.label}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.section>
  );
}
