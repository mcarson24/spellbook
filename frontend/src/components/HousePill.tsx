const houseStyles: Record<string, string> = {
  gryffindor:
    "bg-red-50 text-red-800 ring-red-600/15 dark:bg-red-400/10 dark:text-red-300 dark:ring-red-400/20",
  slytherin:
    "bg-emerald-50 text-emerald-800 ring-emerald-600/15 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  ravenclaw:
    "bg-blue-50 text-blue-800 ring-blue-600/15 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20",
  hufflepuff:
    "bg-amber-50 text-amber-800 ring-amber-600/15 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
  beauxbatons:
    "bg-violet-50 text-violet-800 ring-violet-600/15 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/20",
  hogwarts:
    "bg-fuchsia-50 text-fuchsia-800 ring-fuchsia-600/15 dark:bg-fuchsia-400/10 dark:text-fuchsia-300 dark:ring-fuchsia-400/20",
}

export const HousePill = ({
  house,
  className,
}: {
  house: string
  className?: string
}) => (
  <span
    className={`inline-flex font-medium ring-1 ring-inset ${className ?? "rounded-full px-2.5 py-1 text-[11px]"} ${
      houseStyles[house.toLowerCase()] ??
      "bg-slate-100 text-slate-600 ring-slate-500/15 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-500/20"
    }`}
  >
    {house}
  </span>
)
