import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  ChartNoAxesColumnIncreasing,
  Check,
  ChevronDown,
  Cpu,
  Crown,
  Factory,
  Fingerprint,
  GraduationCap,
  HeartHandshake,
  Hospital,
  Hotel,
  Landmark,
  Layers3,
  MessageCircle,
  Network,
  Play,
  Quote,
  ShoppingCart,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  Star,
  Truck,
  UserRound,
  UsersRound,
  Workflow,
} from "lucide-react";
import PlAiVideoFeature from "@/components/PlAiVideoFeature";

const storage = [
  {
    icon: UserRound,
    title: "Profile & attributes",
    text: "Name, age and personal information provided at sign-up.",
  },
  {
    icon: Scale,
    title: "Ethics & values",
    text: "The principles that guide choices and responses.",
  },
  {
    icon: MessageCircle,
    title: "Customs & style",
    text: "Habits of speech, manners and everyday customs.",
  },
  {
    icon: SlidersHorizontal,
    title: "Persona options",
    text: "Optional preferences, such as beliefs or culture.",
  },
];

const steps = [
  { icon: UserRound, title: "Real Person", text: "Bio, identity and everyday conversation." },
  { icon: Workflow, title: "Learning & Preprocessing", text: "Conversations become candidate traits." },
  { icon: ShieldCheck, title: "Adoption Validation", text: "Good behaviour is adopted; harmful habits are rejected." },
  { icon: Layers3, title: "Persona DB", text: "Validated traits form the persona's grounded memory." },
  { icon: BrainCircuit, title: "AI Models", text: "The persona guides model responses, disclosed as AI." },
];

const onboarding = [
  ["01", "Sign-up", "Register with personal bio data."],
  ["02", "Face recognition", "Capture the owner's face from three sides."],
  ["03", "Character identification", "Identify character progressively through use."],
  ["04", "Personality classification", "Classify the persona after it develops."],
];

const learning = [
  ["Beginner", "48 hours"],
  ["Intermediate", "100 hours"],
  ["Advanced", "360 hours"],
  ["Professional", "600 hours"],
  ["Persona", "1,000 hours"],
];

const roles = [
  {
    icon: HeartHandshake,
    title: "Family member",
    text: "A familiar voice for everyday conversation, reminders and support at home.",
    tone: "purple",
  },
  {
    icon: UsersRound,
    title: "Office staff",
    text: "A colleague persona that answers, drafts and follows up in a known style.",
    tone: "blue",
  },
  {
    icon: Cpu,
    title: "Factory engineer",
    text: "Preserve skilled know-how for procedures and troubleshooting on every shift.",
    tone: "green",
  },
  {
    icon: Network,
    title: "Trusted partner",
    text: "A partner for any field or task whose character and limits are understood.",
    tone: "amber",
  },
];

const security = [
  "Face recognition for owner identification",
  "Owner certificate and secure profile",
  "Continuously updated learning-character database",
  "Behavioural signals to flag possible impersonation",
  "Encrypted, privacy-protected data",
  "Clear disclosure that responses are AI",
];

const sectors = [
  ["Healthcare", "Patient enquiries · training · handover"],
  ["Education", "Tutoring · teacher support · onboarding"],
  ["Banking", "Customer support · KYC guidance · compliance"],
  ["Manufacturing", "Engineer know-how · troubleshooting · SOPs"],
  ["Retail", "Product FAQs · customer service · staff training"],
  ["Government", "Citizen enquiries · form guidance"],
  ["Legal", "Knowledge transfer · first drafts · client intake"],
  ["Corporate", "Onboarding · policy FAQs · documentation"],
  ["Logistics", "Dispatch · driver FAQs · shift handover"],
  ["Hospitality", "Guest services · multilingual concierge"],
];

const sectorIcons = [
  Hospital,
  GraduationCap,
  Landmark,
  Factory,
  ShoppingCart,
  Landmark,
  Scale,
  Building2,
  Truck,
  Hotel,
];

const benefits = [
  "Lower operational costs (estimated 20–50%)",
  "Higher productivity (estimated 30–70%)",
  "Preserve expert know-how",
  "Consistent and scalable AI workforce",
];

const investments = [
  ["$10B+", "Estimated market opportunity (global)"],
  ["20%+", "Forecast annual growth (AI persona market)"],
  ["5+", "Key industry segments"],
  ["High", "Scalability and recurring revenue potential"],
];

const whyInvest = [
  ["Model-agnostic", "Works on top of ChatGPT, Gemini, Grok and Claude through APIs."],
  ["Validated persona", "Adoption Validation Layer checks traits before learning."],
  ["Identity-secured", "Owner identification and a live character database."],
  ["Grounded & transparent", "Answers use stored memory and disclose they are AI."],
  ["Compounding learning", "The persona deepens with validated use over time."],
];

const roadmap = [
  ["Phase 1", "Foundation", "Persona engine, preprocessing and adoption validation."],
  ["Phase 2", "Pilots", "Evaluate learning stages and impact with selected partners."],
  ["Phase 3", "Identity", "Explore owner certification and enterprise verification."],
  ["Phase 4", "Scale", "Partner integrations and broader multilingual adoption."],
];

const faqs = [
  ["What is PL-AI?", "A persona layer for existing AI models, intended to learn a person's characteristics, values and customs."],
  ["Does it build its own LLM?", "No. PL-AI is model-agnostic and connects to existing models through APIs."],
  ["How does it avoid bad habits?", "Candidate traits are intended to pass through an Adoption Validation Layer before being added."],
  ["How long does it take?", "The concept proposes learning milestones from 48 to 1,000 cumulative hours. These are not measured results."],
  ["Will users know it's AI?", "Yes. PL-AI responses are intended to disclose that they come from AI."],
  ["Does it prevent deepfakes?", "No system can guarantee that. Identity and behaviour checks could complement other security controls."],
];

const plAiVideos = [
  {
    id: "v_UjdMSOcDM",
    title: "PL-AI Flow Chart",
    description: "Personal Learning Artificial Intelligence working flowchart.",
    category: "Flowchart",
    language: "PL-AI",
    duration: "10:24",
  },
  {
    id: "6AA7Y8KQ1AY",
    title: "Emi — English Version",
    description: "A Personal Learning Artificial Intelligence conversation in English.",
    category: "English",
    language: "English",
    duration: "08:37",
  },
  {
    id: "BDPE9VTO8P0",
    title: "Emi — Japanese Version",
    description: "A Personal Learning Artificial Intelligence conversation in Japanese.",
    category: "Japanese",
    language: "Japanese",
    duration: "08:31",
  },
  {
    id: "cVEXjYW5zWA",
    title: "Grandpa with Kids — Japanese",
    description: "A PL-AI persona conversation with Grandpa and kids in Japanese.",
    category: "Japanese",
    language: "Japanese",
    duration: "09:12",
  },
  {
    id: "WdZWautGTh0",
    title: "Grandpa with Kids — English",
    description: "A PL-AI persona conversation with Grandpa and kids in English.",
    category: "English",
    language: "English",
    duration: "09:05",
  },
];

function SectionTitle({
  eyebrow,
  title,
  className = "",
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-fuchsia-400">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-xl font-extrabold leading-tight text-white sm:text-2xl">
        {title}
      </h2>
    </div>
  );
}

function GlowCard({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <article
      id={id}
      className={`rounded-xl border border-violet-400/25 bg-[linear-gradient(145deg,rgba(49,39,112,0.42),rgba(12,18,53,0.88))] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_18px_rgba(111,58,255,0.1)] ${className}`}
    >
      {children}
    </article>
  );
}

export default function PlAiPage() {
  return (
    <main className="plai-page mx-auto w-[94%] max-w-[1480px] pb-8 text-white">
      <section className="relative isolate overflow-hidden rounded-2xl border border-violet-400/25 bg-[#080b25] px-5 pb-6 pt-7 sm:px-8 lg:min-h-[315px] lg:px-10 lg:py-9">
        <Image
          src="/assets/plai%20ai%20hero%20background.png"
          alt=""
          fill
          priority
          aria-hidden="true"
          className="-z-20 object-cover object-[62%_42%] opacity-90"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,10,37,0.98)_0%,rgba(8,10,37,0.92)_34%,rgba(8,10,37,0.45)_70%,rgba(8,10,37,0.32)_100%)]" />
        <div className="relative z-10 max-w-[58%] max-lg:max-w-[72%] max-sm:max-w-full">
          <span className="inline-flex rounded-full border border-violet-400/50 bg-violet-600/25 px-3 py-1 text-[10px] font-semibold text-violet-100 shadow-[0_0_16px_rgba(148,78,255,0.3)]">
            Personal Learning Artificial Intelligence
          </span>
          <h1 className="mt-3 max-w-xl text-3xl font-black leading-[1.03] tracking-tight sm:text-4xl lg:text-5xl">
            The AI that learns
            <br />
            who <span className="text-fuchsia-400">you are.</span>
          </h1>
          <p className="mt-3 max-w-lg text-xs leading-[1.55] text-indigo-100/90 sm:text-sm">
            PL-AI turns the world&apos;s leading AI models into a trusted
            persona of a real person—learned through conversation, validated
            for good behaviour and secured by identity.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-rose-600 to-red-500 px-4 py-2 text-xs font-bold shadow-[0_0_20px_rgba(239,68,68,0.35)] transition hover:brightness-110"
            >
              Partner with PL-AI <ArrowRight size={14} />
            </Link>
            <a
              href="#concept"
              className="inline-flex items-center gap-2 rounded-md border border-violet-300/40 bg-indigo-950/60 px-4 py-2 text-xs font-semibold text-white transition hover:border-violet-300"
            >
              <Play size={13} /> Explore the concept
            </a>
          </div>
          <p className="mt-3 text-[9px] text-indigo-100/65">
            DTS Advanced Research Center · Concept &amp; Design: Prof. Dr.
            Hironao Takahashi (Japan)
          </p>
        </div>
        <div className="absolute right-[4%] top-1/2 hidden w-[25%] -translate-y-1/2 rotate-[-3deg] rounded-xl border border-cyan-300/50 bg-[#101642]/85 p-4 shadow-[0_0_35px_rgba(101,83,255,0.42)] backdrop-blur-md lg:block">
          <p className="text-sm font-extrabold italic text-violet-200">PL-AI</p>
          {["Learn from You", "Validate Behaviour", "Build Your Persona", "Work with Leading AI"].map((item) => (
            <div key={item} className="mt-3 flex items-center gap-2 border-b border-white/10 pb-2 text-[10px] text-indigo-50">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-violet-300/60 text-violet-200">
                <Check size={11} />
              </span>
              <span className="flex-1">{item}</span>
              <Check size={12} className="text-cyan-300" />
            </div>
          ))}
        </div>
        <div className="relative z-10 mt-5 grid gap-2 sm:grid-cols-3 lg:absolute lg:bottom-4 lg:left-10 lg:right-[33%]">
          {[
            ["Model-agnostic", "ChatGPT, Gemini, Grok and Claude APIs."],
            ["Validated learning", "Only reviewed traits enter the persona."],
            ["Identity-secured", "Owner identification and live persona DB."],
          ].map(([title, text], index) => {
            const Icon = [Layers3, ShieldCheck, Fingerprint][index];
            return (
              <div key={title} className="flex items-center gap-2 rounded-lg border border-violet-300/25 bg-[#100f39]/80 px-3 py-2 backdrop-blur-sm">
                <Icon size={20} className="shrink-0 text-violet-300" />
                <p className="text-[9px] leading-tight text-indigo-100/80">
                  <strong className="block text-[10px] text-white">{title}</strong>
                  {text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="concept" className="scroll-mt-24 border-b border-violet-400/15 py-5">
        <div className="grid gap-3 md:grid-cols-[0.38fr_0.62fr]">
          <div className="border-r-0 border-violet-400/20 md:border-r md:pr-5">
            <SectionTitle eyebrow="The Concept" title="A persona layer for the age of generative AI." />
            <p className="mt-2 text-xs leading-5 text-indigo-100/75">
              PL-AI does not replace today&apos;s AI models—it gives them a real
              person&apos;s character.
            </p>
          </div>
          <div className="space-y-2 text-[10px] leading-[1.55] text-indigo-100/75">
            <p>
              PL-AI is a persona layer built on existing models such as ChatGPT,
              Gemini, Grok and Claude through their APIs. It stores a person&apos;s
              characteristics, attributes, ethics, values and customs—from
              basic profile data to the way they think, speak and decide.
            </p>
            <p>
              Answers are grounded in persona memory and disclose that they
              come from AI. The Adoption Validation Layer reviews candidate
              traits before they are learned. This preprocessing—what to learn
              and what to reject—is the core value of PL-AI.
            </p>
          </div>
        </div>
        <h3 className="mb-2 mt-4 text-xs font-bold text-white">What PL-AI stores</h3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {storage.map(({ icon: Icon, title, text }) => (
            <GlowCard key={title} className="flex items-start gap-2 p-2.5">
              <Icon size={18} className="mt-0.5 shrink-0 text-violet-300" />
              <p className="text-[9px] leading-[1.4] text-indigo-100/70">
                <strong className="mb-0.5 block text-[10px] text-white">{title}</strong>
                {text}
              </p>
            </GlowCard>
          ))}
        </div>
      </section>

      <PlAiVideoFeature />

      <section id="videos" className="scroll-mt-24 border-y border-violet-400/15 py-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <SectionTitle eyebrow="PL-AI videos" title="See Personal Learning AI in action." />
            <p className="mt-2 max-w-2xl text-[10px] leading-4 text-indigo-100/70">
              Explore flowcharts, persona conversations and multilingual demonstrations from the PL-AI project.
            </p>
          </div>
          <a
            href="https://www.youtube.com/@IICMVTZ"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[9px] font-bold text-fuchsia-300 transition hover:text-fuchsia-200"
          >
            View All Videos <ArrowRight size={12} />
          </a>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ["All Videos", "5"],
            ["Flowchart", "1"],
            ["English", "2"],
            ["Japanese", "2"],
            ["AI Demonstration", "3"],
          ].map(([label, count], index) => (
            <span
              key={label}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[8px] font-semibold ${
                index === 0
                  ? "border-fuchsia-400/70 bg-fuchsia-500/20 text-white"
                  : "border-violet-400/40 bg-[#171548]/80 text-indigo-100/80"
              }`}
            >
              {index === 0 ? <Play size={10} fill="currentColor" /> : index === 1 ? <Workflow size={10} /> : index === 2 ? <span className="rounded border border-indigo-200/50 px-1 text-[7px]">EN</span> : index === 3 ? <span className="rounded border border-indigo-200/50 px-1 text-[7px]">JP</span> : <Sparkles size={10} />}
              {label} ({count})
            </span>
          ))}
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {plAiVideos.map(({ id, title, description, category, language, duration }) => (
            <GlowCard key={id} className="overflow-hidden p-0">
              <a
                href={`https://youtu.be/${id}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Watch ${title} on YouTube`}
                className="group block"
              >
                <div
                  className="relative aspect-video overflow-hidden bg-[#080d26] bg-cover bg-center"
                  style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d26]/85 via-transparent to-[#070a25]/10" />
                  <span className="absolute left-1/2 top-1/2 flex h-9 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-red-600 text-white shadow-[0_0_18px_rgba(239,68,68,0.65)] transition group-hover:scale-110">
                    <Play size={19} fill="currentColor" />
                  </span>
                  <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[8px] font-bold text-white">
                    {duration}
                  </span>
                </div>
                <div className="p-2.5">
                  <h3 className="text-[10px] font-bold text-white">{title}</h3>
                  <p className="mt-0.5 min-h-7 text-[8px] leading-3 text-indigo-100/70">{description}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      <span className="rounded bg-violet-500/25 px-1.5 py-0.5 text-[7px] font-semibold text-violet-100">{category}</span>
                      <span className="rounded bg-indigo-400/20 px-1.5 py-0.5 text-[7px] font-semibold text-indigo-100">{language}</span>
                    </div>
                    <span className="shrink-0 text-[8px] font-semibold text-fuchsia-300">Watch on YouTube ↗</span>
                  </div>
                </div>
              </a>
            </GlowCard>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 grid gap-4 py-5 lg:grid-cols-[0.24fr_0.76fr]">
        <div className="self-center">
          <SectionTitle eyebrow="How PL-AI works" title="Five steps from a real person to a trusted AI persona." />
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <GlowCard key={title} className="relative p-3">
              <Icon size={20} className="mx-auto text-violet-300" />
              <h3 className="mt-2 text-center text-[10px] font-bold text-white">
                {index + 1}. {title}
              </h3>
              <p className="mt-1 text-center text-[9px] leading-[1.4] text-indigo-100/70">{text}</p>
              {index < steps.length - 1 && (
                <ArrowRight size={13} className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-fuchsia-400 lg:block" />
              )}
            </GlowCard>
          ))}
        </div>
      </section>

      <section id="onboarding" className="scroll-mt-24 grid gap-4 py-5 lg:grid-cols-[0.58fr_0.42fr]">
        <div className="rounded-2xl border border-violet-400/15 bg-[#0a1030]/65 p-4">
          <SectionTitle eyebrow="Onboarding & learning stages" title="A persona is not configured—it is earned through use." />
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {onboarding.map(([number, title, text], index) => {
              const Icon = [UserRound, Fingerprint, Sparkles, GraduationCap][index];
              return (
                <GlowCard key={number} className="flex gap-2 p-2.5">
                  <Icon size={18} className="mt-0.5 shrink-0 text-cyan-300" />
                  <p className="text-[9px] leading-[1.4] text-indigo-100/70">
                    <strong className="block text-[10px] text-white">Step {number}: {title}</strong>
                    {text}
                  </p>
                </GlowCard>
              );
            })}
          </div>
        </div>
        <div className="rounded-2xl border border-violet-400/25 bg-[linear-gradient(145deg,rgba(20,19,64,0.96),rgba(7,12,39,0.98))] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_22px_rgba(110,69,255,0.12)] sm:p-4">
          <p className="text-xs font-extrabold text-fuchsia-300">
            Learning Stages{" "}
            <span className="font-normal text-indigo-100/75">
              (Cumulative Usage)
            </span>
          </p>
          <div className="relative mt-4">
            <span
              aria-hidden="true"
              className="absolute left-[8%] right-[8%] top-[19px] h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-500 shadow-[0_0_8px_rgba(192,132,252,0.9)]"
            />
            <ol className="relative grid grid-cols-5 gap-1">
              {learning.map(([stage, hours], index) => {
                const StageIcon = [
                  Sprout,
                  ChartNoAxesColumnIncreasing,
                  Layers3,
                  Star,
                  Crown,
                ][index];
                const isPersona = index === learning.length - 1;

                return (
                  <li
                    key={stage}
                    className="z-10 flex min-w-0 flex-col items-center text-center"
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border bg-[#21144f] text-violet-200 ${
                        isPersona
                          ? "h-12 w-12 border-fuchsia-300 bg-violet-700/70 text-white shadow-[0_0_20px_rgba(217,70,239,0.75)]"
                          : "border-violet-300/55 shadow-[0_0_12px_rgba(139,92,246,0.45)]"
                      }`}
                    >
                      <StageIcon size={isPersona ? 23 : 20} strokeWidth={2} />
                    </span>
                    <span className="mt-2 text-[8px] font-bold leading-tight text-white sm:text-[10px]">
                      {stage}
                    </span>
                    <span className="mt-1 text-[8px] leading-tight text-indigo-100/80 sm:text-[10px]">
                      {hours}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          <blockquote className="mt-4 flex items-center gap-2 rounded-xl border border-violet-400/35 bg-[linear-gradient(100deg,rgba(88,53,165,0.5),rgba(34,30,91,0.9))] px-3 py-2.5 shadow-[0_0_14px_rgba(139,92,246,0.2)] sm:px-4">
            <Quote
              size={24}
              fill="currentColor"
              className="shrink-0 text-fuchsia-400"
            />
            <p className="text-center text-[9px] font-medium italic leading-snug text-indigo-50 sm:text-[11px]">
              “Learning accuracy improves day by day—every conversation makes
              the persona more truly yours.”
            </p>
          </blockquote>
          <p className="mt-2 text-[8px] leading-4 text-indigo-100/50">
            Proposed usage milestones in the concept brief; not measured PL-AI
            results.
          </p>
        </div>
      </section>

      <section id="vision" className="scroll-mt-24 py-5">
        <div className="grid gap-4 lg:grid-cols-[0.27fr_0.73fr]">
          <div className="self-center">
            <SectionTitle eyebrow="The potential of PL-AI & future vision" title="From AI tool to trusted partner." />
            <p className="mt-2 text-[10px] leading-4 text-indigo-100/70">
              As AI becomes part of everyday life, people may want to work with someone they already know.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {roles.map(({ icon: Icon, title, text, tone }) => (
              <GlowCard
                key={title}
                className={`p-3 ${
                  tone === "green"
                    ? "border-emerald-400/40 bg-emerald-950/30"
                    : tone === "amber"
                      ? "border-amber-300/40 bg-amber-950/25"
                      : ""
                }`}
              >
                <Icon size={18} className="text-violet-300" />
                <h3 className="mt-2 text-[10px] font-bold text-white">{title}</h3>
                <p className="mt-1 text-[9px] leading-[1.4] text-indigo-100/70">{text}</p>
              </GlowCard>
            ))}
          </div>
        </div>
        <blockquote className="mx-auto mt-3 max-w-3xl rounded-full border border-violet-400/25 bg-violet-950/35 px-4 py-2 text-center text-[10px] font-semibold italic text-violet-100">
          “People don&apos;t just want an AI. They want to work with someone they already know.”
        </blockquote>
      </section>

      <section className="grid gap-3 py-5 lg:grid-cols-[0.92fr_1.2fr_0.96fr]">
        <GlowCard id="security" className="scroll-mt-24 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck size={26} className="shrink-0 text-violet-300 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
            <div className="min-w-0">
              <SectionTitle eyebrow="Security & identity" title="Identity you can verify." />
              <ul className="mt-3 space-y-2">
                {security.slice(0, 4).map((item) => (
                  <li key={item} className="flex gap-2 text-[9px] leading-4 text-indigo-100/80">
                    <Check size={12} className="mt-0.5 shrink-0 text-fuchsia-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-2 text-[8px] leading-3 text-indigo-100/50">
            Identity features are proposed safeguards, not guarantees against impersonation or hacking.
          </p>
        </GlowCard>

        <GlowCard id="sectors" className="scroll-mt-24 p-4">
          <div className="flex items-center gap-3">
            <Network size={24} className="shrink-0 text-violet-300 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
            <SectionTitle eyebrow="Industries & applications" title="Knowledge for every sector." />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
            {sectors.map(([sector, details], index) => {
              const SectorIcon = sectorIcons[index];
              return (
                <div
                  key={sector}
                  title={`${sector}: ${details}`}
                  className="flex min-h-[58px] flex-col items-center justify-center rounded-lg border border-violet-300/15 bg-[linear-gradient(145deg,rgba(33,43,91,0.8),rgba(12,18,53,0.95))] px-1.5 py-2 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition hover:border-violet-300/45 hover:bg-violet-900/40"
                >
                  <SectorIcon size={18} className="text-indigo-100 drop-shadow-[0_0_6px_rgba(147,131,255,0.7)]" />
                  <span className="mt-1 text-[8px] font-semibold leading-tight text-white">{sector}</span>
                </div>
              );
            })}
          </div>
        </GlowCard>

        <GlowCard className="p-4">
          <div className="flex items-start gap-3">
            <ChartNoAxesColumnIncreasing size={26} className="shrink-0 text-fuchsia-300 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]" />
            <div className="min-w-0">
              <SectionTitle eyebrow="Business benefits" title="A lasting, scalable asset." />
              <ul className="mt-3 space-y-2">
                {benefits.map((item) => (
                  <li key={item} className="flex gap-2 text-[9px] leading-4 text-indigo-100/80">
                    <Check size={12} className="mt-0.5 shrink-0 text-fuchsia-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-2 text-[8px] text-indigo-100/50">
            Cost and productivity ranges are indicative, not measured PL-AI results.
          </p>
        </GlowCard>
      </section>

      <section className="grid gap-3 py-4 lg:grid-cols-[0.92fr_1.08fr]">
        <GlowCard id="invest" className="scroll-mt-24 p-3 sm:p-4">
          <div className="flex items-center gap-3">
            <Layers3 size={25} className="shrink-0 text-violet-300 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
            <SectionTitle eyebrow="Investment opportunity" title="A new layer for personal AI." />
          </div>
          <div className="mt-3 grid grid-cols-2 divide-x divide-violet-300/20 rounded-xl border border-violet-300/15 bg-[#101638]/65 sm:grid-cols-4">
            {investments.map(([value, label]) => (
              <div key={value} className="px-2 py-2.5 text-center">
                <p className="text-xl font-black text-fuchsia-300 sm:text-2xl">{value}</p>
                <p className="mt-1 text-[8px] leading-3 text-indigo-100/70 sm:text-[9px]">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[8px] leading-3 text-indigo-100/50">
            Concept estimates are not PL-AI market research or revenue forecasts.
          </p>
          <div className="mt-3 border-t border-violet-300/15 pt-2">
            <p className="text-[9px] font-bold text-violet-200">Why PL-AI</p>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
              {whyInvest.slice(0, 4).map(([title]) => (
                <span key={title} className="inline-flex items-center gap-1 text-[8px] text-indigo-100/70">
                  <Check size={10} className="text-fuchsia-300" /> {title}
                </span>
              ))}
            </div>
            <p className="mt-2 text-[8px] leading-3 text-indigo-100/60">
              Why now: AI is becoming personal, trust is critical, and organisations need to preserve expertise.
            </p>
          </div>
        </GlowCard>

        <GlowCard id="roadmap" className="scroll-mt-24 p-3 sm:p-4">
          <div className="flex items-center gap-3">
            <Network size={24} className="shrink-0 text-violet-300 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
            <div className="flex flex-wrap items-baseline gap-x-2">
              <SectionTitle eyebrow="Roadmap" title="From concept to scale." />
              <span className="text-[8px] text-indigo-100/55">(Indicative phases)</span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {roadmap.map(([phase, title, text], index) => (
              <div key={phase} className="relative min-h-[88px] rounded-lg border border-violet-300/15 bg-[#101638]/65 p-2">
                <p className="text-[9px] font-bold text-fuchsia-300">{phase}</p>
                <p className="text-[9px] font-semibold text-white">{title}</p>
                <p className="mt-1 text-[8px] leading-3 text-indigo-100/65">{text}</p>
                {index < roadmap.length - 1 && (
                  <ArrowRight size={13} className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-fuchsia-400 sm:block" />
                )}
              </div>
            ))}
          </div>
        </GlowCard>
      </section>

      <GlowCard id="faq" className="scroll-mt-24 p-3 sm:p-4">
        <div className="grid items-center gap-3 lg:grid-cols-[auto_1fr]">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-300/50 text-lg text-violet-200 shadow-[0_0_12px_rgba(139,92,246,0.45)]">?</span>
            <SectionTitle eyebrow="FAQ" title="Common questions." />
          </div>
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-lg border border-violet-300/30 bg-[linear-gradient(145deg,rgba(33,43,91,0.8),rgba(12,18,53,0.95))] px-3 py-2"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[9px] font-semibold text-white">
                  {question}
                  <ChevronDown size={13} className="shrink-0 text-violet-200 transition group-open:rotate-180" />
                </summary>
                <p className="mt-2 border-t border-violet-300/15 pt-2 text-[8px] leading-4 text-indigo-100/70">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </GlowCard>

      <section id="contact" className="my-4 scroll-mt-24 grid items-center gap-4 rounded-2xl border border-violet-300/35 bg-[linear-gradient(100deg,rgba(105,42,211,0.75),rgba(39,31,116,0.92),rgba(82,38,172,0.8))] p-4 shadow-[0_0_30px_rgba(123,58,237,0.2)] md:grid-cols-[1fr_auto_auto]">
        <div className="flex items-center gap-3">
          <HeartHandshake size={34} className="shrink-0 text-violet-100" />
          <div>
            <h2 className="text-lg font-black text-white">Partner with PL-AI</h2>
            <p className="text-[9px] leading-4 text-violet-100/75">
              Join us for a pilot, investment or strategic collaboration to bring personalised, trusted AI personas to real-world use.
            </p>
          </div>
        </div>
        <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-red-500 px-4 py-2 text-[10px] font-bold text-white hover:bg-red-400">
          Contact Us <ArrowRight size={13} />
        </Link>
        <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-violet-100/40 px-4 py-2 text-[10px] font-semibold text-white hover:bg-white/10">
          Request Investor Briefing <ArrowRight size={13} />
        </Link>
      </section>

    </main>
  );
}
