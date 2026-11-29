import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "./ChevronDown"
import { DropdownMenu } from "./DropdownMenu"

export const OrderByDropdown = ({
  orderBy,
  handleSetOrderBy,
}: {
  orderBy: string
  handleSetOrderBy: (value: string) => void
}) => {
  const [showOrderByMenu, setShowOrderByMenu] = useState<boolean>(false)
  const orderByMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutsideMenu = (e: MouseEvent) => {
      if (
        orderByMenuRef.current &&
        !orderByMenuRef.current.contains(e.target as Node)
      ) {
        setShowOrderByMenu(false)
      }
    }

    document.addEventListener("click", handleClickOutsideMenu)
    return () => document.removeEventListener("click", handleClickOutsideMenu)
  }, [])

  return (
    <div
      ref={orderByMenuRef}
      className="relative flex justify-between items-center mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400"
    >
      <p className="inline-flex items-center">Choose a wizard</p>
      <button
        id="dropdownDelayButton"
        data-dropdown-toggle="dropdownDelay"
        data-dropdown-delay="500"
        data-dropdown-trigger="hover"
        className="inline-flex items-center justify-center rounded-base px-4 py-2.5 uppercase hover:cursor-pointer"
        type="button"
        onClick={() => setShowOrderByMenu(!showOrderByMenu)}
      >
        Order By
        <ChevronDown />
      </button>
      {showOrderByMenu && (
        <DropdownMenu orderBy={orderBy} handleSetOrderBy={handleSetOrderBy} />
      )}
    </div>
  )
}
