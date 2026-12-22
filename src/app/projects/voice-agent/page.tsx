import type { Metadata } from "next";
import { Bullets, CaseHeader, CaseStudyShell, Decision, DiagramArrow, Facts, NextCase, Section, TalkCta } from "@/components/CaseStudy";

// The 3-second version of the system: one headline, three boxes in a line, one branch to the doctor.
// Wide screens draw it as a line; narrower ones stack it, with each box's title and note side by side while there is room.
function Box({ title, sub, strong = false }: { title: string; sub: string; strong?: boolean }) {
  return (
    <div
      className={`h-full border-2 px-4 py-4 md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:items-baseline md:gap-x-6 xl:block ${
        strong ? "border-cobalt bg-cobalt text-white" : "border-ink bg-paper text-ink"
      }`}
    >
      <p className="text-lg font-extrabold leading-tight tracking-[-0.02em]">{title}</p>
      <p className={`mt-1 md:mt-0 xl:mt-1.5 text-[15px] leading-snug [text-wrap:balance] ${strong ? "text-cobalt-soft" : "text-ink-2"}`}>{sub}</p>
    </div>
  );
}

function Wire({ label }: { label: string }) {
  return (
    <div className="flex xl:flex-col items-center justify-center gap-x-3 gap-y-1 py-2 xl:py-0 xl:px-1 text-ink" aria-hidden="true">
      <DiagramArrow dir="both-v" className="xl:hidden" />
      <DiagramArrow dir="both-h" className="hidden xl:block" />
      <span className="text-[15px] text-ink-3 whitespace-nowrap xl:order-first">{label}</span>
    </div>
  );
}

function VoiceAgentDiagram() {
  return (
    <figure className="border-2 border-ink p-5 md:p-8" aria-labelledby="voice-diagram-caption">
      <figcaption id="voice-diagram-caption" className="text-ink text-xl md:text-2xl font-extrabold leading-snug tracking-[-0.01em] max-w-[36ch] [text-wrap:balance]">
        One model listens and speaks. The harness sets the rules. A doctor approves the reports.
      </figcaption>
      <p className="sr-only">
        A patient or doctor talks to the harness over live audio. The harness, written in Node.js and TypeScript, sets strict rules and a curated
        dataset for each session and streams audio to and from Gemini Live, which turns speech into speech. Report drafts from the harness go to a
        doctor for approval.
      </p>
      <div className="mt-6 md:mt-8 grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-x-3" aria-hidden="true">
        <Box title="Patient, doctor" sub="Web or app, any language" />
        <Wire label="live audio" />
        <Box title="Harness" sub="Rules + curated data, in TypeScript" strong />
        <Wire label="live audio" />
        <Box title="Gemini Live" sub="Native audio: speech to speech" />

        <div className="xl:col-start-3 flex items-center justify-center gap-3 py-2 text-ink">
          <DiagramArrow dir="down" />
          <span className="text-[15px] text-ink-3">
            <span className="xl:hidden">harness sends a </span>report draft
          </span>
        </div>
        <div className="xl:col-start-3">
          <Box title="Doctor approves" sub="A human check before it goes out" />
        </div>
      </div>
    </figure>
  );
}

const title = "Real-time voice AI agent case study | Dheeraj Shrivastav";
const description =
  "How we built a real-time voice AI agent for patients and doctors on Gemini Live: native speech-to-speech with no separate STT/TTS hops, strict guardrails over a curated dataset, live language switching, and a token-efficient harness.";

// Page-level openGraph replaces the inherited one, so the site share card is named explicitly.
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Dheeraj Shrivastav, Product Engineer" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects/voice-agent" },
  openGraph: { title, description, url: "/projects/voice-agent", type: "article", siteName: "Dheeraj Shrivastav", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, creator: "@Dheeraj_08_", images: [shareImage] },
};

const facts = [
  { label: "Where", value: "At work, in a healthcare company. In production; the code is private." },
  { label: "Role", value: "Co-built it with the product team" },
  { label: "Users", value: "Patients and doctors, in their daily workflow" },
  { label: "Model", value: "Gemini Live (native audio, speech in and speech out)" },
  { label: "Stack", value: "Node.js, TypeScript, WebSockets, Azure" },
  { label: "Languages", value: "Any language Gemini Live supports, switchable mid-conversation" },
  { label: "Outcome", value: "Manual physician intervention down 65%" },
];

export default function VoiceAgentCaseStudy() {
  return (
    <CaseStudyShell>
      <CaseHeader
        no="02"
        title="A voice AI agent that patients and doctors can talk to in real time"
        intro="A voice agent that holds live conversations with patients and doctors and helps with their daily workflow: it runs patient self-assessments, answers questions from a curated dataset, and drafts personalized reports that doctors approve. The code is private, so this page explains the design decisions instead."
      />

      <Facts items={facts} />

      <Section title="The problem">
        <p>
          Voice only works if it feels like a conversation. Most voice agents chain three systems: speech-to-text, then a
          language model, then text-to-speech. Each step waits for the one before it, and the pauses add up. People talk
          over the agent, repeat themselves, or give up.
        </p>
        <p>
          Healthcare raises the stakes. A fluent but made-up answer is worse than no answer, so the agent has to stay
          strictly inside information the team trusts. And patients don&apos;t all speak the same language, or stick to one.
        </p>
      </Section>

      <Section title="How it works">
        <VoiceAgentDiagram />
        <p>
          Audio streams both ways over WebSockets. There is no separate transcription or text-to-speech service in the
          loop: Gemini Live listens and speaks natively, in a natural-sounding voice. The harness decides what each session
          knows and how it must behave.
        </p>
      </Section>

      <Section title="Key decisions">
        <div className="space-y-10">
          <Decision
            title="Native speech-to-speech instead of an STT → LLM → TTS chain"
            why="Every hop in a chained pipeline adds waiting before the patient hears anything. One native-audio model removes two of those hops, so replies start sooner and the conversation stays live. The voice also keeps a natural tone instead of sounding like text being read aloud."
          >
            Gemini Live handles listening, reasoning, and speaking in a single real-time session.
          </Decision>
          <Decision
            title="A curated dataset in context, behind strict rules"
            why="Answers must come from information the team trusts, with no guessing on medical facts. Loading a curated dataset into the session context means every answer has a known source, and there's no retrieval step to slow a live conversation down."
          >
            The agent answers only from the curated dataset and follows explicit behavior rules and decision logic, which
            keeps it from hallucinating.
          </Decision>
          <Decision
            title="Doctors approve reports before they reach patients"
            why="Guardrails cut the risk of a bad answer; doctor review catches what guardrails miss, on the output that matters most. That split is what lets the agent take routine work off physicians safely."
          >
            The agent drafts each personalized report and a doctor reviews and approves it before delivery.
          </Decision>
          <Decision
            title="A harness tuned for token efficiency"
            why="Live voice sessions use tokens continuously, for audio and for the context the model carries. At daily production volume, wasted tokens are a direct cost."
          >
            I optimized the harness to spend fewer tokens per conversation, to keep the running cost down.
          </Decision>
          <Decision
            title="Any supported language, switchable mid-conversation"
            why="Patients and doctors don't all share one language, and many switch languages mid-conversation. Forcing a single language would exclude people or make conversations stilted."
          >
            Users can speak any language Gemini Live supports and change language whenever they want; the agent follows in
            real time.
          </Decision>
        </div>
      </Section>

      <Section title="Results">
        <Bullets
          items={[
            "In production, used by patients and doctors as part of their daily workflow.",
            "Manual physician intervention on patient self-assessments down 65%.",
            "Live conversation without separate speech-to-text and text-to-speech hops, with a natural-sounding voice, in any language the model supports.",
          ]}
        />
      </Section>

      <Section title="What I'd measure next">
        <p>
          The design choices above are about latency, accuracy and cost, so the next step is putting numbers on all three:
        </p>
        <Bullets
          items={[
            "Response latency per turn (median and worst case), from the end of the user's speech to the first audio back.",
            "Tokens and cost per conversation, tracked over time so harness changes show their effect.",
            "A guardrail test set of tricky and off-dataset questions, run on every change to rules or data, to prove the agent still stays inside the dataset.",
          ]}
        />
      </Section>

      <NextCase href="/projects/dappdrop" />

      <TalkCta />
    </CaseStudyShell>
  );
}
