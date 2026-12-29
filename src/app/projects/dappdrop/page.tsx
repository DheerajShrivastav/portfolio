import type { Metadata } from "next";
import { Bullets, CaseHeader, CaseStudyShell, Decision, DiagramBox, Facts, Finding, NextCase, Screens, Section, StackedConnector, TalkCta } from "@/components/CaseStudy";
import { WEB3_RESUME_URL } from "@/content/site";

// The 3-second version: one headline, the four steps money goes through and where each one runs, then the two parts that run them.
const steps = [
  { no: "01", title: "Host locks rewards", sub: "Into escrow, before anyone starts", lane: "On-chain" },
  { no: "02", title: "Tasks are checked", sub: "The app verifies and signs (EIP-\u2060712)", lane: "Off-chain" },
  { no: "03", title: "Winners list published", sub: "Merkle root + 24h dispute window", lane: "On-chain" },
  { no: "04", title: "Winners claim", sub: "Paid straight from escrow", lane: "On-chain" },
];

// At lg the notes start on the second step's left edge: a quarter of the box, less its padding, border and column gap.
const partCols = "md:grid-cols-[9.5rem_minmax(0,1fr)] lg:grid-cols-[calc(25%-29px)_minmax(0,1fr)]";

function DappDropDiagram() {
  return (
    <figure className="border-2 border-ink p-5 md:p-8" aria-labelledby="dappdrop-diagram-caption">
      <figcaption id="dappdrop-diagram-caption" className="text-ink text-xl md:text-2xl font-extrabold leading-snug tracking-[-0.01em] max-w-[34ch] [text-wrap:balance]">
        Rewards are locked first. Only winners on the published list can claim them.
      </figcaption>

      <ol className="mt-6 md:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6">
        {steps.map((s) => (
          <li key={s.no} className="flex flex-col border-t-4 border-ink pt-3">
            <span className="tabular text-[2.25rem] font-black leading-none tracking-[-0.05em] text-ink" aria-hidden="true">
              {s.no}
            </span>
            <span className="mt-2 text-lg font-extrabold leading-tight tracking-[-0.01em] text-ink">{s.title}</span>
            <span className="mt-1 text-[15px] leading-snug text-ink-2 [text-wrap:balance]">{s.sub}</span>
            {/* Pushed to the foot of the cell, so the lanes line up across a row */}
            <span className="mt-auto pt-3">
              <span className="block border-t border-ink/20 pt-2 text-[15px] leading-snug font-medium text-ink-3">{s.lane}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-8 md:mt-10">
        <DiagramBox
          title="Off-chain"
          cols={partCols}
          note={
            <>
              <span className="font-semibold text-ink">Next.js app + workers.</span> Login, task checks, EIP-712 signer and a subgraph with RPC fallback. Keeper and
              relayer are built, <span className="whitespace-nowrap">not live yet.</span>
            </>
          }
        />
        <StackedConnector label="signatures" />
        <p className="sr-only">The off-chain app signs completed tasks, and the on-chain contract checks those signatures.</p>
        <DiagramBox
          title="On-chain"
          core
          cols={partCols}
          note={
            <>
              <span className="font-semibold text-white">Web3Campaigns contract.</span> Escrow and claims, plus NFT and reward modules. Not upgradeable.
            </>
          }
        />
      </div>
    </figure>
  );
}

const title = "DappDrop case study | Dheeraj Shrivastav";
const description =
  "How I designed DappDrop, Web3 quest campaigns with the reward locked in escrow first: EIP-712 task checks, Merkle payouts and the fund-drain bug a test caught.";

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
  { label: "Status", value: "Public beta, Sepolia testnet. No external audit yet." },
  { label: "Contracts", value: "Solidity, Foundry, OpenZeppelin" },
  { label: "Off-chain", value: "Next.js 15, Prisma, PostgreSQL, The Graph" },
  { label: "Tests", value: "291 unit + 29 invariant (contracts v0.7.1)" },
];

export default function DappDropCaseStudy() {
  return (
    <CaseStudyShell>
      <CaseHeader
        no="03"
        title="DappDrop: Web3 quest campaigns with the reward locked in escrow first"
        intro="A project locks its reward in escrow, people complete tasks, and winners claim ERC-20, ERC-721 or ERC-1155 rewards on-chain after the campaign ends. This page covers the decisions that shaped it and the bugs caught before real money was involved."
        links={[
          { label: "Live app (testnet)", href: LIVE },
          { label: "Contracts repo", href: CONTRACTS },
          { label: "App repo", href: APP_REPO },
          { label: "Security findings log", href: FINDINGS },
          { label: "Web3 resume (PDF)", href: WEB3_RESUME_URL },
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
              alt: "DappDrop security page: a status line reading public beta, not audited yet and one key holds every platform role, above a diagram of host wallet, escrow contract and participant wallets headed \"Where your reward sits, and who can move it\".",
              caption: "Security page. It says plainly that the contracts aren't audited and that one key holds every platform role, and shows who can move the reward.",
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
          DappDrop&apos;s answer to the host problem is escrow. The reward goes into the contract before the campaign
          opens, and once anyone has joined, the host can&apos;t cancel. They get back only what is still unclaimed 30 days
          after closing.
        </p>
        <p>
          Against bots, a host can make a campaign verified-humans-only, which allows one wallet per person. That check is
          optional, and no tool stops every bot.
        </p>
      </Section>

      <Section title="How it is built">
        <DappDropDiagram />
        <p>
          The core contract handles the campaign lifecycle (Draft → Open → Ended → Closed, or Cancelled), escrow and
          claims. NFT settlement and the by-rank and by-points payouts live in separately deployed satellite contracts.
          The contracts are not upgradeable, by design.
        </p>
        <p>
          The steps above show a campaign paid from a winners list. By-rank and by-points payouts need no list: the
          contract works them out itself. A fee module exists in the code but isn&apos;t deployed, so there is no platform
          fee during the beta.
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
            title="A campaign can't open until its reward is in place"
            why="People do the work before they are paid, so the reward has to be there before they start. A promise they rely on belongs in the contract, not only in the copy."
          >
            Opening fails until the contract holds the tokens or NFTs, or the host&apos;s written promise of an off-chain
            prize, which the app doesn&apos;t offer yet.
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
            A task is recorded as done only with an EIP-712 attestation from the SIGNER_ROLE service, or by the
            contract&apos;s own balance check for token-holding tasks.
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

      <Section title="Bugs caught before real money was involved">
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
          <Finding severity="High severity" title="A host could close without paying anyone">
            <p>
              Where winners are paid from a published list, a host could close the finished campaign without ever
              publishing one. Nobody could claim after that, and 30 days later the host could take the whole reward back.
            </p>
            <p>
              An internal red-team review of the site&apos;s promises found it, not a test. The contract now refuses to
              close a campaign that still owes its winners a list, and the new tests fail when the fix is taken out.
            </p>
          </Finding>
          <Finding severity="Critical" title="Tasks that participants could self-complete">
            <p>
              <code className="font-mono text-[0.92em] text-ink">completeTask</code> let any wallet mark social and
              proof-of-humanity tasks as done by itself. Those tasks now require a signed attestation. The fix has been live
              since October 2026 (v0.7.0).
            </p>
          </Finding>
        </div>
      </Section>

      <Section title="How I verify work">
        <p>
          AI coding agents write much of DappDrop&apos;s code to my specs. I own the architecture, the security model, and
          the gate nothing is deployed without:
        </p>
        <Bullets
          items={[
            "Foundry unit tests plus stateful-fuzz invariant suites for escrow solvency, NFT inventory, attestation replay and opening only with a reward in place.",
            "Negative controls: deliberately breaking a fix to prove the invariant actually fails without it.",
            "Slither and Aderyn static analysis, with every finding and its status recorded in the security findings log.",
            "Honest claims: every campaign rule on the site links to the deployed code that enforces it, and nothing says \"audited\", because no external audit has been done.",
          ]}
        />
      </Section>

      <Section title="Status and what's next">
        <p>
          DappDrop is in public beta on Sepolia testnet, with internal test campaigns only and no real users yet. Version
          0.7.1 went live on 25 December 2026 with every fix on this page, and its source is verified on Etherscan.
        </p>
        <p>
          Before mainnet it needs an external audit, and separate keys for the platform roles that one key holds today. The
          keeper that ends campaigns on schedule and the gasless claim relayer are built but not switched on.
        </p>
        <p>
          One limit is by design: a host can still publish an unfair winners list. It stays public for 24 hours before
          claims open, so people can flag it, but the contract can&apos;t judge what is fair.
        </p>
      </Section>

      <NextCase href="/projects/voice-agent" />

      <TalkCta />
    </CaseStudyShell>
  );
}
