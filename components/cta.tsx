"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BOOKING_URL, BOOKING_LABEL } from "@/lib/site"

const steps = [
  {
    title: "Technical review",
    meta: "Free, 30 min",
    body: "Bring one system or backlog problem. Leave with a one-page written note: top risks and what we'd do first.",
    get: "One-page written note",
    time: "30 minutes",
    price: "Free",
  },
  {
    title: "Discovery sprint",
    meta: "2 weeks, fixed price",
    body: "Architecture note, plan and estimate. Price agreed before we start. If the plan isn't something you'd act on, you don't pay for the sprint.",
    get: "Architecture note, plan and estimate",
    time: "2 weeks",
    price: "Fixed, agreed upfront",
  },
  {
    title: "Your long-term team",
    meta: "Ongoing",
    body: "Senior engineers on your code within 10 working days, who build, run and improve it for years.",
    get: "Senior engineers who build, run and improve it",
    time: "Starts within 10 working days",
    price: "Monthly per engineer, agreed upfront",
  },
]

const rows: { label: string; key: "get" | "time" | "price" }[] = [
  { label: "What you get", key: "get" },
  { label: "Time", key: "time" },
  { label: "Price", key: "price" },
]

export function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative bg-white rounded-2xl border border-[#e7e5e4] p-8 lg:p-14 overflow-hidden">
            <div className="relative z-10">
              {/* Label + headline */}
              <div className="text-center mb-10">
                <span className="text-sm font-semibold text-[#fb6e3e] tracking-wide uppercase mb-4 block">
                  How to start
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1916] tracking-[-0.04em] text-balance">
                  Three steps. The first one is free.
                </h2>
              </div>

              {/* Steps */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="bg-[#fafaf9] rounded-2xl border border-[#e7e5e4] p-6 text-left"
                  >
                    <span className="text-[11px] font-bold text-[#fb6e3e] tracking-widest uppercase mb-3 block">
                      Step {i + 1}
                    </span>
                    <h3 className="text-lg font-bold text-[#1a1916] tracking-tight mb-1">{step.title}</h3>
                    <p className="text-[13px] font-semibold text-[#78716c] mb-3">{step.meta}</p>
                    <p className="text-[14px] text-[#57534e] leading-relaxed">{step.body}</p>
                  </motion.div>
                ))}
              </div>

              {/* Compact comparison */}
              <div className="overflow-x-auto mb-8">
                <table className="w-full min-w-[560px] text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="w-[110px]" />
                      {steps.map((step) => (
                        <th key={step.title} className="px-4 pb-3 text-[12px] font-bold text-[#1a1916]">
                          {step.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.label} className="border-t border-[#e7e5e4]">
                        <th className="py-3 pr-4 text-[11px] font-bold text-[#a8a29e] tracking-widest uppercase align-top">
                          {row.label}
                        </th>
                        {steps.map((step) => (
                          <td key={step.title} className="px-4 py-3 text-[13.5px] text-[#44403c] align-top">
                            {step[row.key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Trial line */}
              <p className="text-center text-lg text-[#57534e] leading-relaxed max-w-2xl mx-auto mb-8">
                Start with one engineer for two weeks. If it isn&apos;t working, you pay only for the days worked.<br /><span className="text-base text-[#78716c]">4 long-term team slots open for Q1 2027.</span>
              </p>

              {/* Single CTA */}
              <div className="flex flex-col items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#fb6e3e] hover:bg-[#e85a2a] text-white font-semibold px-8 h-12 text-base shadow-lg shadow-[#fb6e3e]/25 hover:shadow-xl hover:shadow-[#fb6e3e]/30 transition-all group"
                >
                  <Link href={BOOKING_URL}>
                    {BOOKING_LABEL}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <p className="text-sm text-[#78716c]">
                  30 minutes. You leave with a written one-page note. No pitch.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
