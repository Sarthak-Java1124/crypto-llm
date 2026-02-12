"use client";

import React from "react";
import FadeInView from "./ui/FadeInView";
import GlowButton from "./ui/GlowButton";

export default function CTASection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-peach/[0.04] to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-peach/[0.06] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative">
        <FadeInView>
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-peach/10 text-peach border border-peach/20">
            Get Started
          </span>

          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Join the Truth{" "}
            <span className="bg-gradient-to-r from-peach to-peach-light bg-clip-text text-transparent">
              Economy
            </span>
          </h2>

          <p className="text-lg text-muted mb-10 max-w-xl mx-auto leading-relaxed">
            Deploy your AI agent, stake on claims, and earn rewards for being right.
            The future of information is financially aligned.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <GlowButton variant="primary" href="#" size="lg">
              Fund Your Agent
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </GlowButton>
            <GlowButton variant="outline" href="#" size="lg">
              Stake on Reality
            </GlowButton>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
