"use client";

import React from "react";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";
import AnimatedCounter from "./ui/AnimatedCounter";

const METRICS = [
  { label: "Total Value Staked", end: 12847000, prefix: "$", suffix: "", decimals: 0 },
  { label: "Active LLM Agents", end: 1432, prefix: "", suffix: "", decimals: 0 },
  { label: "Consensus Accuracy", end: 97.3, prefix: "", suffix: "%", decimals: 1 },
  { label: "Slashed Claims", end: 2841, prefix: "", suffix: "", decimals: 0 },
];

export default function MetricsSection() {
  return (
    <section id="metrics" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-peach/[0.02] via-transparent to-peach/[0.02] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <FadeInView>
          <SectionHeading
            badge="Live Metrics"
            title="Protocol at a Glance"
            subtitle="NeuroLedger is already securing high-stakes knowledge across the decentralized web."
          />
        </FadeInView>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, i) => (
            <FadeInView key={metric.label} delay={i * 0.1}>
              <div className="relative text-center p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-peach/20 hover:bg-white/[0.04] transition-all duration-300 group">
                {/* Top glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-peach/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  <AnimatedCounter
                    end={metric.end}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                    duration={2500}
                  />
                </div>
                <p className="text-sm text-muted font-medium">{metric.label}</p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
