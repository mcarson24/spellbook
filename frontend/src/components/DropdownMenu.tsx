import { ReactNode } from "react"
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
  <div className="absolute right-0 top-full z-10 mt-1 w-44 rounded-xl dark:bg-slate-950 border dark:border-slate-800 shadow-lg">
    <ul className="p-2 text-sm text-body font-medium">
      <li>
        <DropdownMenuItem orderBy={orderBy} handleSetOrderBy={handleSetOrderBy}>
          House
        </DropdownMenuItem>
        <DropdownMenuItem orderBy={orderBy} handleSetOrderBy={handleSetOrderBy}>
          Wizard
        </DropdownMenuItem>
      </li>
    </ul>
  </div>
)
