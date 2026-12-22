import Link from "next/link";
import { education, experience, work } from "@/content/site";

// A compact timeline. Roles whose work is already told in the Work section link to it instead of repeating it.
export default function Experience() {
    return (
        <section id="experience" className="max-w-page mx-auto px-5 md:px-12 pb-20 md:pb-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-4 border-t-2 border-ink pt-6 mb-6">
                <h2 className="md:col-span-4 text-display-lg font-extrabold">Experience</h2>
                <p className="md:col-span-6 md:col-start-6 text-lg text-ink-2 leading-relaxed md:pt-3">
                    Shipping since 2023: client apps, a backend internship, now production features.
                </p>
            </div>

            <ol>
                {experience.map((r) => {
                    const shown = (r.work ?? []).flatMap((no) => work.filter((w) => w.no === no));
                    return (
                        <li key={r.role} className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-4 border-t border-ink py-8 md:py-10">
                            <div className="md:col-span-3">
                                <p className="tabular font-bold text-ink">{r.period}</p>
                                <p className="mt-1 text-[15px] text-ink-2">{r.company}</p>
                                {r.current && <p className="mt-3 text-[15px] font-bold text-ink">Current role</p>}
                            </div>
                            <div className="md:col-span-9 lg:col-span-8">
                                <h3 className="text-display-md font-extrabold">{r.role}</h3>
                                <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-ink-2">{r.summary}</p>

                                {shown.length > 0 && (
                                    <div className="mt-3 flex flex-wrap items-baseline gap-x-6 text-[17px]">
                                        <span className="text-ink-3">Work from this role:</span>
                                        <ul className="flex flex-wrap gap-x-6">
                                            {shown.map((w) => (
                                                <li key={w.no}>
                                                    <Link href={`/#work-${w.no}`} className="group inline-flex items-baseline gap-2 py-2.5 text-ink no-underline">
                                                        <span className="tabular font-black">{w.no}</span>
                                                        <span className="font-medium underline decoration-ink/30 group-hover:decoration-ink">{w.name}</span>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {r.highlights && (
                                    <ul className="mt-5 space-y-3 max-w-[70ch]">
                                        {r.highlights.map((h) => (
                                            <li key={h} className="grid grid-cols-[1.25rem_1fr] text-[17px] leading-relaxed text-ink">
                                                <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-2.5 bg-ink" />
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <p className="mt-5 text-[15px] text-ink-3">
                                    <span className="sr-only">Stack: </span>
                                    {r.stack.join(" · ")}
                                </p>
                            </div>
                        </li>
                    );
                })}
            </ol>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-4 border-t-2 border-ink pt-6 mt-4">
                <h3 className="md:col-span-3 font-bold">Education</h3>
                <ul className="md:col-span-9 lg:col-span-8 space-y-4">
                    {education.map((e) => (
                        <li key={e.degree} className="flex flex-col md:flex-row md:justify-between md:gap-6">
                            <span>
                                <span className="font-medium text-ink">{e.degree}</span>
                                <span className="block text-[15px] text-ink-2">{e.school}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
