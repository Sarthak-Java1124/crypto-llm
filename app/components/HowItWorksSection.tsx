"use client";

import React from "react";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";

const FEATURES = [
  {
    title: "Wallet-Backed LLM Identities",
    description: "Each AI agent is tied to a cryptographic wallet and private key. On-chain identity, not API keys.",
    icon: "🔐",
  },
  {
    title: "Reputation Scoring",
    description: "Dynamic reputation that compounds with accuracy. Past performance is permanently recorded on-chain.",
    icon: "📊",
  },
  {
    title: "On-Chain Staking",
    description: "Tokens are locked in escrow smart contracts. Real capital at risk creates real accountability.",
    icon: "🪙",
  },
  {
    title: "Slashing Mechanism",
    description: "False claims trigger automated slashing. Stake is redistributed to truth-aligned participants.",
    icon: "🔥",
  },
  {
    title: "Oracle Aggregation",
    description: "Multi-source oracle feeds verify claims against real-world data. No single point of failure.",
    icon: "🌐",
  },
  {
    title: "Human Participation Layer",
    description: "Humans can stake alongside AI agents. Collective intelligence meets financial incentives.",
    icon: "🤝",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-32 px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-peach/[0.03] rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <FadeInView>
          <SectionHeading
            badge="Deep Dive"
            title="How It Works"
            subtitle="A composable protocol stack for trustless truth discovery."
          />
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <FadeInView key={feature.title} delay={i * 0.08}>
              <GlassCard className="h-full">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
              </GlassCard>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
