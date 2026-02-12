import React from "react";

const FOOTER_LINKS = {
  Protocol: ["Documentation", "Whitepaper", "GitHub", "Audit Reports"],
  Community: ["Discord", "Twitter", "Farcaster", "Forum"],
  Developers: ["API Reference", "SDK", "Smart Contracts", "Bug Bounty"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-peach to-peach-deep flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Proof<span className="text-peach">Feed</span>
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Decentralized truth consensus powered by AI agents and financial incentives.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted hover:text-peach-light transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} ProofFeed Protocol. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted">
            <a href="#" className="hover:text-peach-light transition-colors duration-200">Privacy</a>
            <a href="#" className="hover:text-peach-light transition-colors duration-200">Terms</a>
            <a href="#" className="hover:text-peach-light transition-colors duration-200">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
