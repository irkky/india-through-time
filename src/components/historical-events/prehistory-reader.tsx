import { EventActions } from "./event-actions";
import type { HistoricalEra } from "@/types/history";
import { compareHistoricalDates, formatHistoricalDate } from "@/lib/historical-date";
import { prehistoryGaps } from "@/data/timeline/prehistory/gaps";
import { ContentNeeds } from "./content-needs";
import { EventDetails, ImageNeeds } from "./event-details";
import { HistoricalVideos } from "./historical-videos";

/** Server-rendered evidence remains readable without the scroll animation or JavaScript. */
export function PrehistoryReader({
  era,
  id = "prehistory-reader",
  gaps = prehistoryGaps,
}: {
  readonly era: HistoricalEra;
  readonly id?: string;
  readonly gaps?: readonly {
    readonly periodId: string;
    readonly topic: string;
    readonly missing: readonly string[];
  }[];
}) {
  const periods = era.periods.map((period) => ({
    ...period,
    events: [...period.events].sort((a, b) => compareHistoricalDates(a.dateStart, b.dateStart)),
  }));
  const records = periods.flatMap((period) => period.events);
  const following = new Map(records.map((event, index) => [event.id, records[index + 1]]));
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="history-reader bg-[#f2ecdf] px-6 py-20 text-[#20251f] sm:px-10"
    >
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#8f3e28]">
          Read the evidence
        </p>
        <h2 id={`${id}-title`} className="mt-3 text-4xl font-semibold">
          {era.title}, in context
        </h2>
        <p className="mt-5 leading-7">
          Explore the records and their sources by period. The cinematic timeline sorts events by
          their starting dates; regional traditions overlap. Approximate dates are marked and refer
          to the specific evidence described. Scroll distance reflects reading time, not a linear
          year scale. This is an expandable overview, not an exhaustive catalogue.
        </p>
        {id === "classical-reader" && (
          <p className="mt-4 leading-7">
            This chapter follows Indian history from c. 200 BCE to 1500 CE. Regional phases are
            navigation conventions, not uniform changes across the subcontinent. Ranges remain
            visible when a topic continues into another phase; there is no year zero between BCE and
            CE.
          </p>
        )}
        {id === "early-modern-reader" && (
          <p className="mt-4 leading-7">
            This chapter uses 1498–1765 as a working range. It follows the Indian subcontinent’s
            regional histories, including places now outside India’s borders. European powers appear
            through their actions in India. Long topic windows overlap; 1765 marks a transition in
            Company revenue authority, not the disappearance of Mughal or regional institutions.
            Later commemorative images are dated separately from the events they depict.
          </p>
        )}
        <nav aria-label={`${era.title} reading sections`} className="my-8 flex flex-wrap gap-3">
          {era.periods.map((period) => (
            <a
              key={period.id}
              href={`#read-${period.id}`}
              className="rounded border border-[#20251f]/30 px-3 py-2 text-sm underline"
            >
              {period.title}
            </a>
          ))}
        </nav>
        {periods.map((period) => (
          <section
            key={period.id}
            id={`read-${period.id}`}
            className="scroll-mt-8 border-t border-[#20251f]/20 py-8"
          >
            <h3 className="text-2xl font-semibold">{period.title}</h3>
            {period.introduction && <p className="mt-3 leading-7">{period.introduction}</p>}
            {!!period.videos?.length && <HistoricalVideos videos={period.videos} />}
            {period.context?.map((context) => (
              <div key={context.title} className="my-5 rounded-lg bg-white/50 p-5">
                <h4 className="font-semibold">{context.title}</h4>
                <p className="mt-2 leading-7">{context.text}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {context.sources.map((source) => (
                    <li key={source.id}>
                      <a className="underline" href={source.url}>
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {period.events.map((event) => {
              const next = following.get(event.id);
              const detailed = new Set(event.details?.map((detail) => detail.text.trim()));
              const notes = event.interpretationNotes ?? [];
              let scope = event.dateScope?.trim();
              for (const note of notes) {
                const text = note.text.trim();
                if (text && scope?.endsWith(text)) scope = scope.slice(0, -text.length).trim();
              }
              return (
                <details
                  key={event.id}
                  id={`read-${event.id}`}
                  className="my-4 scroll-mt-8 rounded-lg border border-[#20251f]/20 bg-white/40 p-5"
                >
                  <summary className="cursor-pointer font-semibold">
                    {event.title}
                    <span className="mt-1 block text-sm font-normal text-[#665c4a]">
                      {formatHistoricalDate(event.dateStart, {
                        approximate: event.approximateDate,
                      })}
                      {event.dateEnd &&
                        ` — ${formatHistoricalDate(event.dateEnd, { approximate: event.approximateDate })}`}
                    </span>
                  </summary>
                  <nav className="record-breadcrumb" aria-label="Reading position">
                    <a href={`#${id}`}>{era.title}</a>
                    <span aria-hidden="true"> / </span>
                    <a href={`#read-${period.id}`}>{period.title}</a>
                  </nav>
                  <div className="record-actions">
                    <EventActions id={event.id} />
                    <a className="mt-3 inline-block underline" href={"/#event=" + event.id}>
                      View on timeline
                    </a>
                  </div>
                  {!detailed.has(event.description.trim()) && (
                    <p className="mt-4 leading-7">{event.description}</p>
                  )}
                  {scope && (
                    <p className="mt-3 text-sm">
                      <strong>Date scope: </strong>
                      {scope}
                    </p>
                  )}
                  {event.regions && (
                    <p className="mt-3 text-sm">Location: {event.regions.join("; ")}</p>
                  )}
                  {event.significance &&
                    event.significance !== event.description &&
                    !detailed.has(event.significance.trim()) && (
                      <p className="mt-3 leading-7">{event.significance}</p>
                    )}
                  {notes
                    .filter(
                      (note) =>
                        !event.details?.some(
                          (detail) =>
                            detail.text.trim() === note.text.trim() &&
                            note.sourceIds?.every((id) => detail.sourceIds.includes(id)),
                        ),
                    )
                    .map((note, index) => (
                      <p key={index} className="mt-4 border-l-2 border-[#8f3e28] pl-4 leading-7">
                        <strong>Evidence note: </strong>
                        {note.text}
                      </p>
                    ))}
                  <EventDetails event={event} />
                  <ImageNeeds event={event} />
                  <h5 className="mt-5 font-semibold">Sources</h5>
                  <ul className="mt-2 space-y-3 text-sm leading-6">
                    {event.sources.map((source) => (
                      <li key={source.id}>
                        <a href={source.url} className="underline">
                          {source.title}
                        </a>
                        <span className="block">
                          {[source.author, source.publisher, source.publicationYear]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                        {event.citations
                          ?.filter(({ sourceId }) => sourceId === source.id)
                          .map((citation, index) => (
                            <span key={index} className="block text-[#665c4a]">
                              {citation.locator}
                              {citation.note ? ` — ${citation.note}` : ""}
                            </span>
                          ))}
                      </li>
                    ))}
                  </ul>
                  <ContentNeeds event={event} />
                  <nav className="record-continuation" aria-label="Continue reading">
                    {next ? (
                      <a href={`#read-${next.id}`}>Next record: {next.title} →</a>
                    ) : (
                      <a href="#chapter-index">Browse all chapters →</a>
                    )}
                  </nav>
                </details>
              );
            })}
            {gaps
              .filter((gap) => gap.periodId === period.id)
              .map((gap) => (
                <aside
                  key={gap.topic}
                  className="mt-6 rounded-lg border border-dashed border-[#8f3e28]/40 p-5"
                >
                  <h4 className="font-semibold">Coverage note: {gap.topic}</h4>
                  <p className="mt-3 text-sm leading-6">
                    This topic is not yet represented by a dated timeline record. It remains in the
                    reading context until its chronology and supporting evidence can be verified; no
                    date has been invented to force it into the journey.
                  </p>
                </aside>
              ))}
          </section>
        ))}
      </div>
    </section>
  );
}
