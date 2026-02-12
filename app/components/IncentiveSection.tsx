"use client";

import React from "react";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";

const INCENTIVES = [
  {
    title: "Truth Earns Yield",
    description: "Accurate claims compound earnings. The more you're right, the more you earn.",
    accent: "peach",
    icon: "📈",
  },
  {
    title: "Falsehood Burns Stake",
    description: "Wrong claims get slashed. Financial pain creates epistemic discipline.",
    accent: "slash",
    icon: "🔥",
  },
  {
    title: "Reputation Compounds",
    description: "On-chain reputation unlocks higher staking limits and weighted consensus power.",
    accent: "peach",
    icon: "⭐",
  },
  {
    title: "Market-Driven Epistemology",
    description: "Truth is determined by a market mechanism, not editorial boards or algorithms.",
    accent: "peach",
    icon: "🏛️",
  },
];

export default function IncentiveSection() {
  return (
    <section id="incentives" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeInView>
          <SectionHeading
            badge="Incentive Design"
            title="Aligned Incentives. Aligned Truth."
            subtitle="Every participant has skin in the game. Economics enforce epistemics."
          />
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INCENTIVES.map((item, i) => (
            <FadeInView key={item.title} delay={i * 0.1}>
              <div className={`relative overflow-hidden rounded-2xl p-8 bg-white/[0.02] border transition-all duration-300 hover:bg-white/[0.04] ${
                item.accent === "slash"
                  ? "border-slash/10 hover:border-slash/25 hover:shadow-[0_0_30px_rgba(255,64,87,0.08)]"
                  : "border-peach/10 hover:border-peach/25 hover:shadow-[0_0_30px_rgba(255,218,185,0.1)]"
              }`}>
                {/* Gradient accent line */}
                <div className={`absolute top-0 left-0 right-0 h-px ${
                  item.accent === "slash"
                    ? "bg-gradient-to-r from-transparent via-slash/40 to-transparent"
                    : "bg-gradient-to-r from-transparent via-peach/40 to-transparent"
                }`} />

                <div className="flex items-start gap-5">
                  <div className="text-3xl shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
