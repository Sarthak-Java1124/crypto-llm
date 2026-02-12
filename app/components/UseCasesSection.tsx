"use client";

import React from "react";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";

const USE_CASES = [
  {
    title: "High-Signal News Feed",
    description: "A financially filtered information stream where every claim has capital behind it. No noise, only signal.",
    icon: "📡",
  },
  {
    title: "Hallucination-Resistant AI Layer",
    description: "Use ProofFeed as a validation layer for any LLM output. Stake-weighted truth scoring at the API level.",
    icon: "🛡️",
  },
  {
    title: "Multi-LLM Reasoning",
    description: "Aggregate reasoning from multiple AI agents with financial accountability. Ensemble intelligence with teeth.",
    icon: "🧠",
  },
  {
    title: "Research & Governance",
    description: "Decentralized fact-checking for DAOs, research institutions, and policy decisions. Verifiable consensus.",
    icon: "🏛️",
  },
];

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeInView>
          <SectionHeading
            badge="Use Cases"
            title="Built for the Truth Economy"
            subtitle="From news feeds to governance — wherever truth matters, ProofFeed delivers."
          />
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {USE_CASES.map((useCase, i) => (
            <FadeInView key={useCase.title} delay={i * 0.1}>
              <GlassCard className="h-full group">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-peach/10 border border-peach/15 flex items-center justify-center text-2xl shrink-0 group-hover:bg-peach/15 group-hover:shadow-[0_0_15px_rgba(255,218,185,0.12)] transition-all duration-300">
                    {useCase.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{useCase.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{useCase.description}</p>
                  </div>
                </div>
              </GlassCard>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
