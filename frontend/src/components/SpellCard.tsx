import { useState } from "react"
import { BookIcon } from "./BookIcon"
import {
  type Book,
  type Spell,
  type Wizard,
  type BookCast,
} from "../../bindings/changeme"

type Cast = {
  wizard: Wizard
  spell: Spell
  occurences: BookCast[] | null
}

type SpellProps = {
  cast: Cast
}

const categoryStyles: Record<string, string> = {
  charm:
    "bg-orange-50 text-orange-700 dark:bg-orange-400/10 dark:text-orange-300",
  curse:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
  hex: "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300",
  transfiguration:
    "bg-purple-50 text-purple-700 dark:bg-purple-400/10 dark:text-purple-300",
  jinx: "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300",
}

export const SpellCard = ({ cast }: SpellProps) => {
  const [currentBook, setCurrentBook] = useState<Book | null>(null)

  const groupCasts = new Map<
    string,
    { book: BookCast["book"]; count: number }
  >()

  for (const occurence of cast.occurences ?? []) {
    const key = `${occurence.cast_id}-${occurence.book_id}`
    const existingOccurences = groupCasts.get(key)

    if (existingOccurences) {
      existingOccurences.count += 1
    } else {
      groupCasts.set(key, {
        book: occurence.book,
        count: 1,
      })
    }
  }

  const bookCasts = Array.from(groupCasts.entries()).sort(
    ([, a], [, b]) => a.book.id - b.book.id,
  )

  return (
    <article className="flex min-h-0 min-w-0 flex-col rounded-lg border border-divider bg-surface p-4">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <h3 className="min-w-0 wrap-break-word font-serif text-lg leading-snug text-slate-900 dark:text-slate-100">
          {cast.spell.name}
        </h3>
        {cast.spell.category && (
          <span
            className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wider ${
              categoryStyles[cast.spell.category.name.toLowerCase()] ??
              "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
            }`}
          >
            {cast.spell.category.name}
          </span>
        )}
      </div>
      <div className="mb-2 flex flex-wrap gap-1.5 text-slate-500 dark:text-slate-400">
        {bookCasts.map(([key, { book, count }]) => (
          <div
            key={key}
            className="flex items-center gap-0.5 rounded-[5px] bg-slate-50 pr-1.25 transition-colors hover:text-amber-700 focus-within:text-amber-700 dark:bg-slate-800/60 dark:hover:text-amber-300 dark:focus-within:text-amber-300"
          >
            <BookIcon onSetCurrentBook={setCurrentBook} book={book} compact />
            <span className="text-[10px] font-medium tabular-nums">
              ×{count}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto border-t border-slate-100 pt-2 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p className="min-h-8">
          {currentBook?.title ?? "Explore the books where this spell appears."}
        </p>
      </div>
    </article>
  )
}
