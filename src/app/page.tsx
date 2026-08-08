"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Heart,
  Lock,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Brain,
    title: "AI Companion",
    description:
      "A thoughtful space to reflect, ask questions, and explore your thoughts with an AI companion.",
  },
  {
    icon: Heart,
    title: "Private Journal",
    description:
      "Capture your thoughts, experiences, and everyday reflections in a space designed around privacy.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Connect with people, share experiences, and find encouragement in a supportive community.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfcfa] text-slate-900">
      {/* Navigation */}
      <nav className="relative z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
              <Heart className="h-5 w-5" fill="currentColor" />
            </div>

            <div>
              <span className="block text-lg font-semibold tracking-tight">
                ShareCare
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
                by Sameison
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              How it works
            </a>
            <a
              href="#community"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              Community
            </a>

            <a
              href="#get-started"
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-slate-800 hover:shadow-lg"
            >
              Get started
            </a>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-slate-700 md:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-sm font-medium">
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-medium">
                How it works
              </a>
              <a href="#community" className="text-sm font-medium">
                Community
              </a>
              <a
                href="#get-started"
                className="rounded-full bg-slate-900 px-5 py-3 text-center text-sm font-medium text-white"
              >
                Get started
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="get-started"
        className="relative isolate px-6 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28"
      >
        <div className="absolute inset-x-0 top-0 -z-10 h-[600px] overflow-hidden">
          <div className="absolute left-[10%] top-[-15%] h-[420px] w-[420px] rounded-full bg-emerald-100/50 blur-3xl" />
          <div className="absolute right-[5%] top-[5%] h-[360px] w-[360px] rounded-full bg-blue-100/40 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              A new kind of digital wellbeing space
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-7xl">
              Your wellbeing starts with{" "}
              <span className="text-emerald-600">being heard.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              ShareCare brings together thoughtful AI tools, private
              reflection, and human connection in one calm and supportive
              digital space.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#features"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-slate-900/10 transition-all hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Explore ShareCare
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50"
              >
                See how it works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-emerald-600" />
                Privacy-first
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Built with safety in mind
              </span>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-emerald-100/70 via-white to-blue-100/60 blur-2xl" />

            <div className="relative rounded-[2rem] border border-slate-200/80 bg-white p-5 shadow-2xl shadow-slate-900/10">
              <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                      Your space
                    </p>
                    <p className="mt-1 text-xl font-semibold">Good evening.</p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-400/15">
                    <Heart
                      className="h-5 w-5 text-emerald-400"
                      fill="currentColor"
                    />
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400 text-slate-950">
                      <MessageCircle className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        How are you feeling today?
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Take a moment to check in.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-4 gap-2">
                    {["Low", "Okay", "Good", "Great"].map((mood) => (
                      <div
                        key={mood}
                        className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-center text-xs text-slate-300"
                      >
                        {mood}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/[0.06] p-4">
                    <Brain className="h-5 w-5 text-emerald-400" />
                    <p className="mt-3 text-sm font-medium">AI Companion</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Reflect together.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.06] p-4">
                    <Heart className="h-5 w-5 text-rose-300" />
                    <p className="mt-3 text-sm font-medium">Journal</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Make space for yourself.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-y border-slate-200/70 bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
              Everything in one place
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-5xl">
              Tools designed around you.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              ShareCare combines technology and human-centered design to create
              a more thoughtful digital wellbeing experience.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-3xl border border-slate-200 bg-[#fbfcfa] p-7 transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-950">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-900">
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="bg-slate-950 px-6 py-24 text-white lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">
                How it works
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
                A little space can make a big difference.
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-slate-400">
                ShareCare is designed to fit naturally into everyday life.
                Reflect when you need to. Connect when you want to. Grow at
                your own pace.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                ["01", "Check in", "Start with a simple moment of reflection."],
                ["02", "Reflect", "Use your private tools to explore your thoughts."],
                ["03", "Connect", "Find supportive conversations and shared experiences."],
                ["04", "Grow", "Build healthier patterns over time."],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <span className="text-sm font-semibold text-emerald-400">
                    {number}
                  </span>

                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section id="community" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2rem] bg-emerald-50 p-8 sm:p-12 lg:p-16">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
                  <Users className="h-5 w-5" />
                </div>

                <h2 className="mt-6 text-4xl font-semibold tracking-[-0.035em] text-slate-950">
                  You don't have to navigate everything alone.
                </h2>

                <p className="mt-5 max-w-xl leading-8 text-slate-600">
                  ShareCare will bring people together around shared
                  experiences, thoughtful conversations, and mutual support.
                </p>

                <button
                  type="button"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Explore the community
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative hidden min-h-[280px] lg:block">
                <div className="absolute right-10 top-5 h-36 w-36 rounded-full bg-white shadow-lg" />
                <div className="absolute bottom-3 right-32 h-28 w-28 rounded-full bg-emerald-200 shadow-lg" />
                <div className="absolute left-10 top-20 h-24 w-24 rounded-full bg-white shadow-lg" />
                <div className="absolute bottom-0 left-36 h-20 w-20 rounded-full bg-emerald-300 shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-slate-950">ShareCare</p>
            <p className="mt-1 text-sm text-slate-500">
              A Sameison product.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Sameison. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}