import type { Metadata } from "next";
import { Bullets, CaseHeader, CaseStudyShell, Decision, DiagramArrow, Facts, Finding, NextCase, Screens, Section, TalkCta } from "@/components/CaseStudy";

// The 3-second version: one headline, the four steps money goes through, then the parts that run them.
const steps = [
  { no: "01", title: "Host locks rewards", sub: "Into escrow, before anyone starts" },
  { no: "02", title: "Tasks are checked", sub: "The app verifies and signs (EIP-\u2060712)" },
  { no: "03", title: "Winners list published", sub: "Merkle root + 24h dispute window" },
  { no: "04", title: "Winners claim", sub: "Paid straight from escrow" },
];

function DappDropDiagram() {
  return (
    <figure className="border-2 border-ink p-5 md:p-8" aria-labelledby="dappdrop-diagram-caption">
      <figcaption id="dappdrop-diagram-caption" className="text-ink text-xl md:text-2xl font-extrabold leading-snug tracking-[-0.01em] max-w-[34ch] [text-wrap:balance]">
        Rewards are locked first. Only a published list can claim them.
      </figcaption>

      <ol className="mt-6 md:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6">
        {steps.map((s) => (
          <li key={s.no} className="border-t-4 border-ink pt-3">
            <span className="block tabular text-[2.25rem] font-black leading-none tracking-[-0.05em] text-ink" aria-hidden="true">
              {s.no}
            </span>
            <span className="mt-2 block text-lg font-extrabold leading-tight tracking-[-0.01em] text-ink">{s.title}</span>
            <span className="mt-1 block text-[15px] text-ink-2 [text-wrap:balance]">{s.sub}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-y-1 lg:gap-x-3 items-stretch">
        <div className="border-2 border-ink bg-paper px-4 py-4 text-ink">
          <p className="text-lg font-extrabold leading-tight tracking-[-0.01em]">Off-chain</p>
          <p className="mt-1.5 text-[15px] leading-snug [text-wrap:pretty] text-ink-2">
            <span className="font-semibold text-ink">Next.js app + workers.</span> Login, task checks, EIP-712 signer, subgraph with RPC fallback, keeper, relayer (not live yet)
          </p>
        </div>
        <div className="flex lg:flex-col items-center justify-center gap-x-3 gap-y-1 py-2 lg:py-0 lg:px-1 text-ink" aria-hidden="true">
          <DiagramArrow dir="down" className="lg:hidden" />
          <DiagramArrow dir="right" className="hidden lg:block" />
          <span className="text-[15px] text-ink-3 whitespace-nowrap lg:order-first">signatures</span>
        </div>
        <div className="border-2 border-cobalt bg-cobalt px-4 py-4 text-white">
          <p className="text-lg font-extrabold leading-tight tracking-[-0.01em]">On-chain</p>
          <p className="mt-1.5 text-[15px] leading-snug [text-wrap:pretty] text-cobalt-soft">
            <span className="font-semibold text-white">Web3Campaigns contract.</span> Escrow and claims, plus NFT, reward and fee modules. Not upgradeable.
          </p>
        </div>
      </div>
    </figure>
  );
}

const title = "DappDrop case study | Dheeraj Shrivastav";
const description =
  "How I designed a Sybil-resistant on-chain rewards protocol: escrow and Merkle settlement, EIP-712 attestations, fitting under EIP-170, and the fund-drain bug an invariant test caught before launch.";

// Page-level openGraph replaces the inherited one, so the site share card is named explicitly.
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Dheeraj Shrivastav, Product Engineer" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects/dappdrop" },
  openGraph: { title, description, url: "/projects/dappdrop", type: "article", siteName: "Dheeraj Shrivastav", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, creator: "@Dheeraj_08_", images: [shareImage] },
};

const CONTRACTS = "https://github.com/DheerajShrivastav/Dapp-Drop-Smart-Contract";
const APP_REPO = "https://github.com/DheerajShrivastav/DappDrop-FrontEnd";
const LIVE = "https://dapp-drop.dheerajshrivastav.me";
const FINDINGS = `${CONTRACTS}/blob/dev/docs/SECURITY_FINDINGS.md`;

const facts = [
  { label: "Role", value: "Founder; architecture and security model" },
  { label: "Status", value: "Pre-launch, Sepolia testnet. No external audit yet." },
  { label: "Contracts", value: "Solidity, Foundry, OpenZeppelin" },
  { label: "Off-chain", value: "Next.js 15, Prisma, PostgreSQL, The Graph" },
  { label: "Tests", value: "240 unit + 26 invariant (default branch)" },
];

export default function DappDropCaseStudy() {
  return (
    <CaseStudyShell>
      <CaseHeader
        no="03"
        title="DappDrop: on-chain rewards held in escrow and settled by Merkle proof"
        intro="Projects run reward campaigns, participants complete verified tasks, and escrowed ERC-20, ERC-721 and ERC-1155 rewards settle on-chain after the campaign ends. This page covers the decisions that shaped it and the bugs the test suite caught."
        links={[
          { label: "Live app (testnet)", href: LIVE },
          { label: "Contracts repo", href: CONTRACTS },
          { label: "App repo", href: APP_REPO },
          { label: "Security findings log", href: FINDINGS },
        ]}
      />

      <Facts items={facts} />

      <Section title="The live app">
        <p>
          The app is in public beta on Sepolia testnet. These are screens from it as it runs today; you can{" "}
          <a href={LIVE} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-ink/30 hover:decoration-ink">
            open it yourself
          </a>
          .
        </p>
        <Screens
          items={[
            {
              src: "/projects/dappdrop/landing.jpg",
              alt: "DappDrop landing page: the headline \"Don't promise rewards. Lock them in.\" beside a rendered escrow vault, with a Public beta · Sepolia testnet badge.",
              caption: "Landing page. The testnet status sits above the headline, not in the small print.",
            },
            {
              src: "/projects/dappdrop/security.jpg",
              alt: "DappDrop security page headed \"Check our work.\", stating it is not audited by a third party yet, with a status line and a diagram of host wallet, escrow contract and participant wallets.",
              caption: "Security page. It says plainly that the contracts aren't audited, and shows who can move the reward.",
            },
          ]}
        />
      </Section>

      <Section title="The problem">
        <p>
          Airdrop and quest campaigns have two trust problems. Bots farm rewards with many wallets, so real users get
          diluted. And participants have to trust the host: a host can let people do the work, then cancel or never pay.
        </p>
        <p>
          DappDrop&apos;s answer is to lock rewards in escrow up front, verify tasks off-chain with signed attestations,
          and settle on-chain so that once rewards are committed, the host can&apos;t take them back.
        </p>
      </Section>

      <Section title="How it is built">
        <DappDropDiagram />
        <p>
          The core contract handles the campaign lifecycle (Draft → Open → Ended → Closed, or Cancelled), escrow and
          claims. Reward modes beyond Merkle payouts, NFT custody and fees live in separately deployed satellite
          contracts. The contracts are not upgradeable, by design.
        </p>
      </Section>

      <Section title="Key decisions">
        <div className="space-y-10">
          <Decision
            title="Escrow first, then Merkle settlement after the campaign ends"
            why="Paying from the host's live wallet let a host revoke the allowance and leave winners unpaid, and paying in claim order rewarded whoever claimed first. Escrow removes the rug; a Merkle list fixes allocations before anyone claims."
          >
            Hosts fund the campaign into the contract. After it ends, the host publishes a Merkle root of allocations
            and claims open only after a 24-hour dispute window.
          </Decision>
          <Decision
            title="The dispute window re-arms only when the root actually changes"
            why="A review caught that re-publishing the same root would restart the clock, letting a host keep claims locked indefinitely while looking active. Now only a genuinely different root restarts it."
          >
            A corrected allocation gets its own 24-hour review period; a byte-identical update doesn&apos;t.
          </Decision>
          <Decision
            title="Signed attestations instead of hosts marking tasks done"
            why="Off-chain tasks (Discord, Telegram, proof-of-humanity) can't be checked on-chain, so a backend signer verifies them. A per-(participant, campaign, task) version counter blocks replays, and the EIP-712 domain binds each signature to one deployment."
          >
            Task completion is recorded on-chain only through an EIP-712 attestation from the SIGNER_ROLE service.
          </Decision>
          <Decision
            title="Satellite modules to stay under Ethereum's 24 KB contract limit"
            why="The core contract kept hitting the EIP-170 size limit. Moving NFT settlement, tiered rewards and fees into separate contracts made room for security fixes, and pinning each campaign to its module means a later rotation can't desync campaigns already in flight."
          >
            Logic that doesn&apos;t need to be in the core contract lives in satellite contracts it calls into.
          </Decision>
          <Decision
            title="Nobody gets stuck: permissionless ending and a fallback settler"
            why="If a host disappears, rewards shouldn't be locked forever. Anyone can end a campaign once its time is up, and a time-gated SETTLER_ROLE can settle an abandoned one without ever overriding the host."
          >
            Cancellation is also blocked once anyone has participated, so a host can&apos;t collect free work and walk away.
          </Decision>
        </div>
      </Section>

      <Section title="Bugs the tests caught">
        <div className="space-y-10">
          <Finding severity="High severity" title="Cross-campaign escrow drain">
            <p>
              ERC-20 escrow is one shared token balance across all campaigns. After a host swept campaign A&apos;s unclaimed
              funds back, a late claimant on A could still claim, and get paid out of campaign B&apos;s escrow, leaving B
              underwater. The code had a comment saying this was checked; it wasn&apos;t.
            </p>
            <p>
              An escrow-solvency invariant test found it, not manual review, while it was on the dev branch and before any
              launch. Claims now revert once a campaign is swept, with a regression test for this exact path.
            </p>
          </Finding>
          <Finding severity="Critical" title="Tasks that participants could self-complete">
            <p>
              <code className="font-mono text-[0.92em] text-ink">completeTask</code> let any wallet mark social and
              proof-of-humanity tasks as done by itself. Those tasks now require a signed attestation. The fix is merged and
              waiting for the pre-launch redeploy.
            </p>
          </Finding>
        </div>
      </Section>

      <Section title="How I verify work">
        <p>
          AI coding agents write much of DappDrop&apos;s code to my specs. I own the architecture, the security model, and
          the gate nothing merges without:
        </p>
        <Bullets
          items={[
            "Foundry unit tests plus stateful-fuzz invariant suites for escrow solvency, NFT inventory and attestation replay.",
            "Negative controls: deliberately breaking a fix to prove the invariant actually fails without it.",
            "Slither and Aderyn static analysis, with every finding and its status recorded in the security findings log.",
            "Honest claims: no external audit has been done, so nothing on the site says \"audited\".",
          ]}
        />
      </Section>

      <Section title="Status and what's next">
        <p>
          DappDrop runs on Sepolia testnet with internal test campaigns only, with no real users yet. A batch of
          pre-launch security fixes is waiting for a redeploy, and the gasless claim relayer is built but not yet
          switched on. No external audit has been done yet.
        </p>
      </Section>

      <NextCase href="/projects/voice-agent" />

      <TalkCta />
    </CaseStudyShell>
  );
}
