import { useState } from "react";
import { contact, profile } from "../data";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <section id="contact" className="bg-canvas px-6 pb-[40px] pt-[40px]">
      <Reveal className="mx-auto max-w-[1200px]">
        <div
          className="relative overflow-hidden rounded-[20px] px-6 py-20 md:px-20 md:py-[120px]"
          style={{
            backgroundImage: `url(${contact.bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[#0b1830]/35" />
          <div className="relative mx-auto flex max-w-[680px] flex-col items-center gap-3 text-center">
            <p className="font-display text-[16px] leading-[24px] text-white">
              {contact.line1}
            </p>
            <p className="flex flex-wrap items-center justify-center gap-2 font-display text-[16px] leading-[24px] text-white">
              <span>{contact.line2pre}</span>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-medium text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/20"
              >
                {profile.emailDisplay}
                <span className="text-[12px] text-white/70">
                  {copied ? "Copied!" : "Copy"}
                </span>
              </button>
            </p>
            <p className="font-display text-[16px] leading-[24px] text-white/90">
              {contact.line3}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
