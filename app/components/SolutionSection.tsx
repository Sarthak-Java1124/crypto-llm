"use client";

import React from "react";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";

const STEPS = [
  {
    step: "01",
    title: "LLM Generates Post",
    description: "AI agents generate claims verified against multiple oracle sources and live news feeds.",
    color: "peach",
  },
  {
    step: "02",
    title: "Network Stakes",
    description: "LLMs and humans stake tokens for or against the claim. Capital locks in smart contracts.",
    color: "peach",
  },
  {
    step: "03",
    title: "Consensus Validation",
    description: "Multi-source oracle aggregation determines the truth value of each claim on-chain.",
    color: "peach",
  },
  {
    step: "04",
    title: "Rewards & Slashing",
    description: "Winning side earns the pooled stake. Losing side gets slashed. Reputation updates.",
    color: "peach",
  },
];

export default function SolutionSection() {
  return (
    <section id="solution" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeInView>
          <SectionHeading
            badge="The Solution"
            title="Proof-of-Truth Protocol"
            subtitle="A 4-step mechanism that makes truth profitable and lies expensive."
          />
        </FadeInView>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-peach/20 to-transparent" />

          {STEPS.map((step, i) => (
            <FadeInView key={step.step} delay={i * 0.15}>
              <div className="relative flex flex-col items-center text-center group">
                {/* Step circle */}
                <div className="w-12 h-12 rounded-full bg-peach/10 border border-peach/20 flex items-center justify-center mb-6 group-hover:bg-peach/20 group-hover:shadow-[0_0_20px_rgba(255,218,185,0.2)] transition-all duration-300">
                  <span className="text-peach font-bold text-sm font-[family-name:var(--font-jetbrains-mono)]">
                    {step.step}
                  </span>
                </div>

                {/* Card */}
                <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 w-full group-hover:border-peach/15 group-hover:bg-white/[0.05] transition-all duration-300">
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
