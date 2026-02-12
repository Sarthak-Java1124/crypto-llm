"use client";

import React from "react";
import Image from "next/image";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";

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

        <FadeInView delay={0.2}>
          <div className="rounded-3xl overflow-hidden border border-white/[0.06] shadow-[0_0_40px_rgba(255,218,185,0.05)]">
            <Image
              src="/pic-2.png"
              alt="Incentive Design — Truth earns yield, falsehood burns stake, reputation compounds, market-driven epistemology"
              width={1400}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </FadeInView>
      </div>
    </section>
  );
}

