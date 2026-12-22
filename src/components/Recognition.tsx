import Link from "next/link";
import { recognition } from "@/content/site";

// Outside validation in one strip, right under the hero: grant, hackathon win, community.
export default function Recognition() {
    return (
        <section aria-labelledby="recognition-heading" className="max-w-page mx-auto px-5 md:px-12 pb-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-4 border-t border-ink pt-5">
                <h2 id="recognition-heading" className="md:col-span-3 text-[15px] font-bold">
                    Recognition
                </h2>
                <ul className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4">
                    {recognition.map((r) => {
                        const body = (
                            <>
                                <span className="block text-lg font-bold leading-snug tracking-[-0.01em] text-ink">
                                    {r.href ? <span className="underline decoration-ink/30 group-hover:decoration-ink">{r.title}</span> : r.title}
                                </span>
                                <span className="block mt-1 text-[15px] text-ink-2">{r.detail}</span>
                            </>
                        );
                        return (
                            <li key={r.title}>
                                {r.href ? (
                                    <Link href={r.href} className="group block no-underline">
                                        {body}
                                    </Link>
                                ) : (
                                    body
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
