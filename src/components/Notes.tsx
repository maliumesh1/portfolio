import { SectionHeading } from './fx';

// Add a new object here for each new note. No client names or internal data.
const notes = [
  {
    title: "How maker-checker works",
    summary: "Why one person should not both enter and approve.",
    body: ["The maker enters data. The checker verifies it and approves or rejects it.", "The server must block the same user from doing both. Hiding a button is not enough.", "Store the status, who acted and when, for audit."],
  },
  {
    title: "Idempotency in payments",
    summary: "How to stop a double click from charging twice.",
    body: ["The client sends a unique key with each payment request.", "The server saves the key, and a repeat returns the first result.", "A unique constraint protects you when two requests arrive together."],
  },
  {
    title: "Inside HashMap",
    summary: "Buckets, collisions and resizing.",
    body: ["The hash picks a bucket and equals() finds the exact key.", "Since Java 8, a long collision chain can become a balanced tree.", "Past the load factor (0.75 by default) the table doubles."],
  },
  {
    title: "Database indexes",
    summary: "Faster reads have a cost.",
    body: ["An index finds rows without scanning the whole table.", "In a composite index, column order matters.", "Indexes slow writes, so check the query plan first."],
  },
  {
    title: "Isolation levels",
    summary: "What one transaction can see of another.",
    body: ["Read committed stops dirty reads.", "Repeatable read also stops a row changing between two reads.", "Serializable behaves as if transactions ran one at a time, at the cost of throughput."],
  },
  {
    title: "Optimistic vs pessimistic locking",
    summary: "Two users, one record.",
    body: ["Optimistic locking checks a version column and rejects a stale update. JPA offers this with @Version.", "Pessimistic locking locks the row first, so others wait.", "Use optimistic when conflicts are rare."],
  },
  {
    title: "The Saga pattern",
    summary: "Transactions across services.",
    body: ["A saga is a chain of local transactions.", "If one step fails, compensating actions undo the earlier ones.", "It gives eventual consistency, not one atomic commit."],
  },
  {
    title: "Transactional outbox",
    summary: "Never lose an event.",
    body: ["Writing to a database and a message broker separately can leave them out of step.", "Save the event in an outbox table in the same transaction, then publish it.", "An event may be sent twice, so consumers should be idempotent."],
  },
  {
    title: "@Transactional pitfalls",
    summary: "Why a rollback sometimes does not happen.",
    body: ["Spring applies it through a proxy, so a call from inside the same class skips it by default.", "By default it rolls back on unchecked exceptions and errors, not checked exceptions.", "Use rollbackFor when you need more."],
  },
  {
    title: "The N+1 query problem",
    summary: "One list, hundreds of queries.",
    body: ["One query loads the parents, then one more runs for each parent to load children.", "Fix it with a fetch join, an entity graph or batch fetching.", "Turn on SQL logging to spot it."],
  },
];

export default function Notes() {
  return (
    <section id="notes" className="py-20">
      <SectionHeading kicker="Director’s Commentary" title="Notes" />
      <div className="gutter grid gap-4 md:grid-cols-2">
        {notes.map((n) => (
          <details key={n.title} className="glass rounded-2xl p-6">
            <summary className="cursor-pointer">
              <span className="text-lg font-semibold text-bone">{n.title}</span>
              <span className="mt-1 block text-sm text-mist">{n.summary}</span>
            </summary>
            {n.body.map((p) => (
              <p key={p} className="mt-3 text-[15px] leading-relaxed text-bone/85">{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}
