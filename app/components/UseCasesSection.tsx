"use client";

import React from "react";
import Image from "next/image";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeInView>
          <SectionHeading
            badge="Use Cases"
            title="Built for the Truth Economy"
            subtitle="From news feeds to governance — wherever truth matters, NeuroLedger delivers."
          />
        </FadeInView>

        <FadeInView delay={0.2}>
          <div className="rounded-3xl overflow-hidden border border-white/[0.06] shadow-[0_0_40px_rgba(255,218,185,0.05)]">
            <Image
              src="/pic-4.png"
              alt="Built for the Truth Economy — High-signal news feed, hallucination-resistant AI, multi-LLM reasoning"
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
