"use client";

import React, { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { RainbowHeading } from "@/components/ui/RainbowHeading";
import { ParallaxStar } from "@/components/ui/ParallaxStar";
import { OffsetButton } from "@/components/ui/Buttons";
import { FooterGame } from "@/components/layout/FooterGame";

const TOPICS = [
  "General question",
  "Order or subscription help",
  "Wholesale / Stockist inquiry",
  "Pitch us a new candy flavor",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [topicOpen, setTopicOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#fef7e6] min-h-screen pt-32 md:pt-40">
      <section className="c-ContactForm px-[var(--gutter)] pb-20 relative overflow-hidden">
        <div className="max-w-[720px] mx-auto relative">
          <ParallaxStar
            className="hidden md:block absolute -left-24 top-2 w-10 h-10"
            color="#0e0e0e"
            yDistance={-36}
            rotation={40}
          />
          <ParallaxStar
            className="hidden md:block absolute -right-24 top-8 w-8 h-8"
            color="#f15b40"
            filled
            yDistance={-46}
            rotation={-35}
            delay={0.1}
          />
          <ParallaxStar
            className="hidden md:block absolute -left-20 bottom-20 w-7 h-7"
            color="#88c1f8"
            filled
            yDistance={-30}
            rotation={50}
            delay={0.18}
          />
          <ParallaxStar
            className="hidden md:block absolute -right-20 bottom-12 w-9 h-9"
            color="#0e0e0e"
            yDistance={-40}
            rotation={-45}
            delay={0.24}
          />
          <div className="text-center mb-12">
            <RainbowHeading
              text="CONTACT"
              as="h1"
              triggerOnScroll={false}
              className="h2-display text-[#0e0e0e]"
            />
            <p className="mt-4 petitTexte2 text-[#0e0e0e]/80">
              Wholesale inquiries, flavor requests, love letters, or order help
              &mdash; drop us a note!
            </p>
          </div>

          {submitted ? (
            <div className="rounded-[24px] bg-[#acd084] border border-[#0e0e0e] p-10 text-center space-y-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-white border border-[#0e0e0e] flex items-center justify-center">
                <Check className="w-7 h-7 text-[#195e1c]" strokeWidth={2.4} />
              </div>
              <h2 className="text-[28px] uppercase font-normal">Message sent!</h2>
              <p className="text-[16px] text-[#0e0e0e]/80">
                Thanks for reaching out to candrynks. We&rsquo;ll get back to you
                within one fizzy business day.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-[24px] bg-white border border-[#0e0e0e] p-7 md:p-10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] uppercase tracking-wider font-medium mb-1.5">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Alex Fizz"
                    className="w-full h-12 px-4 rounded-[12px] border border-[#0e0e0e] bg-[#fef7e6] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#f15b40]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] uppercase tracking-wider font-medium mb-1.5">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="alex@candrynks.com"
                    className="w-full h-12 px-4 rounded-[12px] border border-[#0e0e0e] bg-[#fef7e6] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#f15b40]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] uppercase tracking-wider font-medium mb-1.5">
                  Topic
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setTopicOpen((v) => !v)}
                    aria-haspopup="listbox"
                    aria-expanded={topicOpen}
                    className="w-full h-12 px-4 rounded-[12px] border border-[#0e0e0e] bg-[#fef7e6] text-[15px] leading-none flex items-center justify-between text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#f15b40]"
                  >
                    <span className="truncate">{topic}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#0e0e0e] transition-transform ${
                        topicOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {topicOpen && (
                    <ul
                      role="listbox"
                      className="absolute z-20 left-0 right-0 mt-1.5 rounded-[12px] border border-[#0e0e0e] bg-white overflow-hidden shadow-sm"
                    >
                      {TOPICS.map((t) => (
                        <li key={t}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={t === topic}
                            onClick={() => {
                              setTopic(t);
                              setTopicOpen(false);
                            }}
                            className={`w-full px-4 py-3 text-left text-[15px] leading-snug cursor-pointer transition-colors ${
                              t === topic
                                ? "bg-[#ffd372]/55 font-medium"
                                : "hover:bg-[#fef7e6]"
                            }`}
                          >
                            {t}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <input type="hidden" name="topic" value={topic} />
                </div>
              </div>

              <div>
                <label className="block text-[13px] uppercase tracking-wider font-medium mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us what's on your mind..."
                  className="w-full p-4 rounded-[12px] border border-[#0e0e0e] bg-[#fef7e6] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#f15b40]"
                />
              </div>

              <div className="pt-2">
                <OffsetButton type="submit" bgColor="#f15b40" fullWidth>
                  Send message
                </OffsetButton>
              </div>
            </form>
          )}
        </div>
      </section>

      <FooterGame />
    </div>
  );
}
