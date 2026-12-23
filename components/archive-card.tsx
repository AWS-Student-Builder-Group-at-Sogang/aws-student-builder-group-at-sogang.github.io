import Link from "next/link";
import { entryHref, typeLabels, type ArchiveEntry } from "@/lib/content";
import { ArchiveThumbnail } from "@/components/archive-thumbnail";
export function ArchiveCard({
  entry,
  heading: Heading = "h2",
}: {
  entry: ArchiveEntry;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="session-card">
      <ArchiveThumbnail body={entry.body} />
      <div className="card-content">
        <div className="entry-meta">
          <span className="badge">{typeLabels[entry.type]}</span>
          <time dateTime={entry.date}>{entry.date.replaceAll("-", ".")}</time>
        </div>
        <Heading>
          <Link href={entryHref(entry.id)}>{entry.title}</Link>
        </Heading>
        {entry.summary && <p>{entry.summary}</p>}
      </div>
      <svg
        className="card-arrow"
        aria-hidden="true"
        viewBox="0 0 16 16"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 8h10m-5-5 5 5-5 5" />
      </svg>
    </article>
  );
}
