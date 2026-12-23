import type { Metadata } from "next";
import { Bullets, CaseHeader, CaseStudyShell, Connector, Decision, DiagramBox, Facts, NextCase, Section, StackedConnector, TalkCta } from "@/components/CaseStudy";

// The 3-second version of the system: one headline, the harness between people and model, one branch to the doctor.
const parts = {
  people: { title: "Patient, doctor", note: "Web or app, any supported language" },
  harness: { title: "Harness", note: "Rules + curated data, in TypeScript" },
  model: { title: "Gemini Live", note: "Native audio: speech to speech" },
  doctor: { title: "Doctor approves", note: "A human check before it goes out" },
};

const linkLabel = "text-[15px] text-ink-3 whitespace-nowrap";

// From xl up: one line, with the doctor's branch dropping from the middle of the harness.
function WideDiagram() {
  const liveAudio = (
    <div className="grid grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <span className={`${linkLabel} self-end justify-self-center`}>live audio</span>
      <Connector axis="x" both />
    </div>
  );
  return (
    <div className="hidden xl:grid grid-cols-[minmax(0,1fr)_6.5rem_minmax(0,1fr)_6.5rem_minmax(0,1fr)]">
      <DiagramBox {...parts.people} />
      {liveAudio}
      <DiagramBox {...parts.harness} core />
      {liveAudio}
      <DiagramBox {...parts.model} />
      <div className="col-start-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center h-12">
        <Connector axis="y" className="col-start-2 h-full" />
        <span className={`${linkLabel} pl-2.5`}>report draft</span>
      </div>
      <DiagramBox {...parts.doctor} className="col-start-3" />
    </div>
  );
}

// Below xl: a tree. Both of the harness's links hang from one spine, so the doctor never reads as the model's output.
// Each tick sits on its box's title line and the spine stops at the last one. The branches' title column is one gutter
// narrower, which keeps every note on the same left edge.
function Branch({ part, label, both }: { part: { title: string; note: string }; label: string; both?: boolean }) {
  return (
    <div className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] grid-rows-[3rem_auto] before:absolute before:inset-y-0 before:left-[27px] before:w-0.5 before:bg-ink last:before:bottom-auto last:before:h-[78px]">
      <span className={`${linkLabel} col-start-2 self-center`}>{label}</span>
      <Connector axis="x" both={both} className="self-start mt-[22px] ml-[29px]" />
      <DiagramBox {...part} cols="md:grid-cols-[9.5rem_minmax(0,1fr)]" />
    </div>
  );
}

function TreeDiagram() {
  return (
    <div className="xl:hidden">
      <DiagramBox {...parts.people} cols="md:grid-cols-[13rem_minmax(0,1fr)]" />
      <StackedConnector label="live audio" both />
      <DiagramBox {...parts.harness} core cols="md:grid-cols-[13rem_minmax(0,1fr)]" />
      <Branch part={parts.model} label="live audio" both />
      <Branch part={parts.doctor} label="report draft" />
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
        A patient or doctor talks to the harness over live audio, on the web or in the app, in any supported language. The harness, written in
        TypeScript, sets the rules and a curated dataset, and streams live audio to and from Gemini Live, which works speech to speech with native
        audio. The harness sends each report draft to a doctor, who approves it before it goes out.
      </p>
      <div className="mt-6 md:mt-8" aria-hidden="true">
        <WideDiagram />
        <TreeDiagram />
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
            "Manual physician intervention down 65%.",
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
