import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Contact";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { CALL_URL, EMAIL, work } from "@/content/site";
import FlowDraw from "@/components/FlowDraw";

// Building blocks for the /projects/* case studies, in the same Swiss poster system as the home page.

export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const pagePad = "max-w-page mx-auto px-5 md:px-12";

export function CaseStudyShell({ children }: { children: ReactNode }) {
    return (
        <>
            <Header />
            <main id="main" className={`${pagePad} pt-8 md:pt-12`}>
                <Link href="/#work" className="group inline-flex items-center gap-2 text-[15px] font-medium text-ink no-underline hover:underline">
                    <ArrowLeft className="w-4 h-4" />
                    Back to work
                </Link>
                {children}
            </main>
            <Footer />
        </>
    );
}

// Title lockup: the stable work index number sits beside the title, as on the home page.
export function CaseHeader({
    no,
    title,
    intro,
    links = [],
}: {
    no: string;
    title: string;
    intro: string;
    links?: { label: string; href: string }[];
}) {
    return (
        <header className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-6 mt-8 md:mt-12 pb-12 md:pb-16 border-b-2 border-ink">
            <span aria-hidden="true" className="md:col-span-2 tabular text-display-xl font-black text-ink">
                {no}
            </span>
            <div className="md:col-span-10 lg:col-span-9">
                <h1 className="text-display-lg font-extrabold max-w-[22ch]">{title}</h1>
                <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink-2 max-w-[62ch]">{intro}</p>
                {links.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a href={l.href} {...ext} className="group inline-flex items-center gap-1 font-medium text-ink underline decoration-ink/30 hover:decoration-ink">
                                    {l.label}
                                    <ArrowUpRight />
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </header>
    );
}

export function Facts({ items }: { items: { label: string; value: string }[] }) {
    return (
        <dl className="grid grid-cols-1 md:grid-cols-12 gap-x-6 py-8 md:py-10 border-b border-ink">
            {items.map((f) => (
                <div key={f.label} className="contents">
                    <dt className="md:col-span-2 md:col-start-3 pt-3 md:py-3 font-bold text-ink">{f.label}</dt>
                    <dd className="md:col-span-8 lg:col-span-7 pb-3 md:py-3 text-[17px] text-ink-2 border-b border-ink/15 md:border-b-0">
                        {f.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

// Text keeps its reading measure; a diagram (a direct <figure> child) gets the full column so its boxes have room.
export function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-5 py-12 md:py-16 border-b border-ink">
            <h2 className="md:col-span-2 text-xl font-extrabold tracking-[-0.02em] leading-tight">{title}</h2>
            <div className="md:col-span-10 lg:col-span-9 md:col-start-3 space-y-5 text-[17px] leading-relaxed text-ink-2 [&>*:not(figure)]:max-w-[68ch]">
                {children}
            </div>
        </section>
    );
}

export function Decision({ title, why, children }: { title: string; why: string; children: ReactNode }) {
    return (
        <div className="border-t border-ink pt-5">
            <h3 className="text-[1.375rem] font-bold tracking-[-0.02em] leading-snug text-ink">{title}</h3>
            <p className="mt-3 text-ink">{children}</p>
            <p className="mt-3">
                <span className="font-bold text-ink">Why. </span>
                {why}
            </p>
        </div>
    );
}

// A finding from testing or review: severity is set in words as trailing meta, not color or an eyebrow.
export function Finding({ severity, title, children }: { severity: string; title: string; children: ReactNode }) {
    return (
        <div className="border-t-2 border-ink pt-5">
            <h3 className="text-[1.375rem] font-bold tracking-[-0.02em] leading-snug text-ink">
                {title}
                <span className="ml-3 align-baseline text-[15px] font-medium tracking-normal text-ink-3">{severity}</span>
            </h3>
            <div className="mt-3 space-y-3">{children}</div>
        </div>
    );
}

export function Bullets({ items }: { items: string[] }) {
    return (
        <ul className="space-y-3">
            {items.map((item) => (
                <li key={item} className="grid grid-cols-[1.25rem_1fr]">
                    <span aria-hidden="true" className="mt-[0.75em] h-[2px] w-2.5 bg-ink" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

// Real screens of the shipped product, captioned with what they show. Below the fold, so lazy-loaded.
export function Screens({ items }: { items: { src: string; alt: string; caption: string }[] }) {
    return (
        <div className="grid grid-cols-1 gap-8">
            {items.map((s) => (
                <figure key={s.src}>
                    <Image
                        src={s.src}
                        alt={s.alt}
                        width={1600}
                        height={1000}
                        sizes="(min-width: 1280px) 760px, (min-width: 768px) 75vw, 100vw"
                        className="w-full h-auto border-2 border-ink"
                    />
                    <figcaption className="mt-3 text-[15px] text-ink-3">{s.caption}</figcaption>
                </figure>
            ))}
        </div>
    );
}

// Diagram parts for the case studies. A box is paper with an ink border; the one core part of a diagram is a cobalt
// block with white text. `cols` sets the title and note side by side from md up.
export function DiagramBox({
    title,
    note,
    core = false,
    cols = "",
    className = "",
}: {
    title: string;
    note: ReactNode;
    core?: boolean;
    cols?: string;
    className?: string;
}) {
    return (
        <div
            className={`border-2 px-4 py-4 ${core ? "border-cobalt bg-cobalt text-white" : "border-ink bg-paper text-ink"} ${
                cols && `md:grid md:items-baseline md:gap-x-6 ${cols}`
            } ${className}`}
        >
            <p className="text-lg font-extrabold leading-tight tracking-[-0.02em]">{title}</p>
            <p className={`mt-1.5 text-[15px] leading-snug [text-wrap:balance] ${cols && "md:mt-0"} ${core ? "text-cobalt-soft" : "text-ink-2"}`}>{note}</p>
        </div>
    );
}

const arrowHeads = {
    left: "M7 1 1 7l6 6M1 7h7",
    right: "M1 1l6 6-6 6M0 7h7",
    up: "M1 7l6-6 6 6M7 1v7",
    down: "M1 1l6 6 6-6M7 0v7",
} as const;

function ArrowHead({ to }: { to: keyof typeof arrowHeads }) {
    const vertical = to === "up" || to === "down";
    return (
        <svg
            className={`shrink-0 overflow-visible ${vertical ? "w-3.5 h-2" : "w-2 h-3.5"}`}
            viewBox={vertical ? "0 0 14 8" : "0 0 8 14"}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
        >
            <path d={arrowHeads[to]} />
        </svg>
    );
}

// A 2px shaft that fills the space it is given, so its tips land on the borders of the boxes it joins.
// It points right (x) or down (y); `both` adds a head at the other end.
export function Connector({ axis, both = false, className = "" }: { axis: "x" | "y"; both?: boolean; className?: string }) {
    const x = axis === "x";
    return (
        <span className={`flex items-center text-ink ${x ? "" : "flex-col"} ${className}`} aria-hidden="true">
            {both && <ArrowHead to={x ? "left" : "up"} />}
            <span className={`flex-1 bg-current ${x ? "h-0.5" : "w-0.5"}`} />
            <ArrowHead to={x ? "right" : "down"} />
        </span>
    );
}

// The link between two stacked boxes: the connector runs down a 56px gutter with its label beside it.
export function StackedConnector({ label, both }: { label: string; both?: boolean }) {
    return (
        <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center h-12" aria-hidden="true">
            <Connector axis="y" both={both} className="h-full justify-self-center" />
            <span className="text-[15px] text-ink-3">{label}</span>
        </div>
    );
}

export interface FlowNode {
    label: string;
    note?: string;
    children?: FlowNode[];
}

// Architecture as a real nested list with drawn connectors (replaces ASCII art).
export function Flow({ nodes, caption }: { nodes: FlowNode[]; caption: string }) {
    const render = (list: FlowNode[], depth: number): ReactNode => (
        <ul className={depth === 0 ? "space-y-6" : "flow-spine relative mt-3 ml-3 pl-5 space-y-3 before:absolute before:inset-y-0 before:left-0 before:w-[2px] before:bg-ink before:origin-top"}>
            {list.map((n) => (
                <li key={n.label} className={depth === 0 ? "" : "flow-tick relative before:absolute before:-left-5 before:top-[0.8em] before:w-4 before:h-[2px] before:bg-ink before:origin-left"}>
                    <span className={depth === 0 ? "inline-block bg-ink text-paper font-bold px-3 py-1.5" : "font-bold text-ink"}>
                        {n.label}
                    </span>
                    {n.note && <span className="block text-[15px] text-ink-2">{n.note}</span>}
                    {n.children && render(n.children, depth + 1)}
                </li>
            ))}
        </ul>
    );

    return (
        <figure className="border-2 border-ink p-5 md:p-7">
            <FlowDraw>{render(nodes, 0)}</FlowDraw>
            <figcaption className="mt-6 pt-4 border-t border-ink/20 text-[15px] text-ink-3">{caption}</figcaption>
        </figure>
    );
}

export function NextCase({ href }: { href: string }) {
    const next = work.find((w) => w.caseStudy === href);
    if (!next) return null;
    return (
        <section aria-labelledby="next-case" className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-5 pt-12 md:pt-16">
            <h2 id="next-case" className="md:col-span-2 text-xl font-extrabold tracking-[-0.02em] leading-tight">
                Read next
            </h2>
            <div className="md:col-span-10 lg:col-span-9 md:col-start-3 border-y-2 border-ink">
                <Link
                    href={href}
                    className="index-row group relative isolate grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-5 md:gap-x-8 py-6 md:py-8 px-4 text-ink no-underline hover:text-white focus-visible:text-white focus-visible:outline-white focus-visible:-outline-offset-4"
                >
                    <span className="tabular text-display-lg font-black">{next.no}</span>
                    <span>
                        <span className="block text-display-md font-extrabold">{next.name}</span>
                        <span className="block mt-2 text-lg text-ink-2 transition-colors group-hover:text-cobalt-soft group-focus-visible:text-cobalt-soft">
                            {next.headline}
                        </span>
                    </span>
                    <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" />
                </Link>
            </div>
        </section>
    );
}

export function TalkCta() {
    return (
        <section className="on-cobalt my-12 md:my-16 bg-cobalt text-white px-6 py-10 md:px-12 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-6 items-end">
            <h2 className="md:col-span-7 text-display-md font-extrabold max-w-[20ch]">Want to go deeper on any of these decisions?</h2>
            <div className="md:col-span-5 flex flex-col sm:flex-row gap-3 md:justify-end">
                <a
                    href={CALL_URL}
                    {...ext}
                    className="inline-flex items-center justify-center bg-white text-cobalt font-bold px-6 py-4 no-underline hover:bg-cobalt-soft transition-[color,background-color,border-color,transform] duration-150 active:duration-75 motion-safe:active:translate-y-px"
                >
                    Book a 30-min call
                </a>
                <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center justify-center border-2 border-white text-white font-bold px-6 py-[14px] no-underline hover:bg-white hover:text-cobalt transition-[color,background-color,border-color,transform] duration-150 active:duration-75 motion-safe:active:translate-y-px"
                >
                    Email me
                </a>
            </div>
        </section>
    );
}
