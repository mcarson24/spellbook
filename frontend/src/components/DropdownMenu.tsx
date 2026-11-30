import { type ReactNode } from "react"
import { DropdownMenuItem } from "./DropdownMenuItem"

export type DropdownMenuProps = {
  children?: ReactNode
  orderBy: string
  handleSetOrderBy: (value: string) => void
}

export const DropdownMenu = ({
  orderBy,
  handleSetOrderBy,
}: DropdownMenuProps) => (
  <div className="absolute top-full right-0 z-10 mt-1 w-44 rounded-xl border border-divider bg-surface shadow-lg">
    <ul className="p-2 text-sm font-medium text-ink">
      <li>
        <DropdownMenuItem orderBy={orderBy} handleSetOrderBy={handleSetOrderBy}>
          House
        </DropdownMenuItem>
      </li>
      <li>
        <DropdownMenuItem orderBy={orderBy} handleSetOrderBy={handleSetOrderBy}>
          Wizard
        </DropdownMenuItem>
      </li>
    </ul>
  </div>
)
