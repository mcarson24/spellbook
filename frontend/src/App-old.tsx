import { useState, useEffect, useRef } from "react"
import { Events, WML } from "@wailsio/runtime"
import { GreetService } from "../bindings/changeme"

// Show the actual Wails version this project was generated against.
const wailsVersion = "v3.0.0"

function App() {
  const [name, setName] = useState<string>("")
  const [time, setTime] = useState<string>("Listening for Time event...")

  const titleNameRef = useRef<HTMLSpanElement | null>(null)
  const toastRef = useRef<HTMLDivElement | null>(null)
  const resultRef = useRef<HTMLSpanElement | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )

  // Crossfade the framework word in the heading ("Wails + React") to the name
  // the user entered ("Wails + <name>"): the old word fades out while the new one
  // fades in over the same spot.
  const swapTitleName = (name: string) => {
    const titleNameElement = titleNameRef.current
    if (!titleNameElement) {
      return
    }
    const current = titleNameElement.querySelector(
      "[data-title-text]:not([data-outgoing])",
    )
    if (!current || current.textContent === name) {
      return
    }
    const incoming = document.createElement("span")
    incoming.className = "col-start-1 row-start-1 transition-[opacity,transform] duration-300 data-entering:translate-y-2 data-entering:opacity-0 data-leaving:-translate-y-2 data-leaving:opacity-0"
    incoming.dataset.titleText = ""
    incoming.dataset.entering = ""
    incoming.textContent = name
    current.setAttribute("data-outgoing", "")
    titleNameElement.appendChild(incoming)
    // Force a reflow so the transitions run from the starting state.
    void incoming.offsetWidth
    delete incoming.dataset.entering
    current.setAttribute("data-leaving", "")
    current.addEventListener("transitionend", () => current.remove(), {
      once: true,
    })
  }

  // Pop the toast with the message Go returned, then auto-dismiss it.
  const showToast = (message: string) => {
    if (resultRef.current) {
      resultRef.current.innerText = message
    }
    if (toastRef.current) {
      toastRef.current.dataset.visible = "true"
    }
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => {
      if (toastRef.current) {
        delete toastRef.current.dataset.visible
      }
    }, 4000)
  }

  const doGreet = () => {
    let n = name || "anonymous"
    swapTitleName(n)
    GreetService.Greet(n).then(showToast).catch(console.error)
  }

  useEffect(() => {
    Events.On("time", (timeValue: any) => {
      // On a narrow screen the full RFC1123 stamp is too wide for the footer, so
      // show just the clock time there (matching the CSS breakpoint).
      const full = timeValue.data
      const compact = (full.match(/\d{1,2}:\d{2}:\d{2}/) || [full])[0]
      setTime(window.matchMedia("(max-width: 640px)").matches ? compact : full)
    })
    // Reload WML so it picks up the wml tags
    WML.Reload()
  }, [])

  return (
    <>
      <main className="mx-auto flex max-w-3xl flex-col items-center px-6 py-12 text-center">
        <header className="mb-10 flex items-center justify-center gap-4">
          <a
            className="inline-flex rounded-xl border border-divider bg-surface p-3 transition-colors hover:bg-selected"
            data-wml-openURL="https://v3.wails.io"
            aria-label="Wails website"
          >
            <img src="/wails.png" className="size-16 object-contain" alt="Wails logo" />
          </a>
          <a
            className="inline-flex rounded-xl border border-divider bg-surface p-3 transition-colors hover:bg-selected"
            data-wml-openURL="https://reactjs.org"
            aria-label="React"
          >
            <img src="/react.svg" className="size-16 object-contain" alt="React logo" />
          </a>
        </header>

        <h1 className="text-4xl font-semibold tracking-tight text-ink">
          <span className="text-accent">Wails +</span>{" "}
          <span className="inline-grid" ref={titleNameRef}>
            <span data-title-text="" className="col-start-1 row-start-1 transition-[opacity,transform] duration-300 data-entering:translate-y-2 data-entering:opacity-0 data-leaving:-translate-y-2 data-leaving:opacity-0">React</span>
          </span>
        </h1>
        <p className="mt-4 text-sm text-muted">
          Build beautiful cross-platform apps with Go and React.
        </p>

        <div className="mt-8 w-full max-w-md">
          <div className="flex items-center gap-3 rounded-lg border border-divider bg-surface p-2">
            <svg
              className="ml-2 size-5 shrink-0 text-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              aria-label="input"
              className="min-w-0 flex-1 rounded bg-transparent px-1 py-2 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your name"
              autoComplete="off"
            />
            <button type="button" aria-label="greet-btn" className="inline-flex items-center gap-2 rounded-md bg-selected px-4 py-2 text-sm font-semibold text-ink transition-colors hover:text-accent" onClick={doGreet}>
              Greet
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </main>

      <hr className="mx-auto max-w-3xl border-divider" />
      <footer className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs text-muted">
        <span className="font-mono">
          <span>{wailsVersion}</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{time}</span>
        </span>
        <a
          className="inline-flex items-center gap-1.5 hover:text-accent"
          data-wml-openURL="https://v3.wails.io"
          aria-label="Wails documentation"
        >
          Docs
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </footer>

      <div className="pointer-events-none fixed right-6 bottom-6 left-6 mx-auto flex max-w-md translate-y-2 flex-col gap-1 rounded-lg border border-divider bg-surface p-4 opacity-0 shadow-lg transition-[opacity,transform] duration-200 data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100" ref={toastRef} role="status" aria-live="polite">
        <span className="text-[10px] font-semibold tracking-wider text-accent uppercase">From Go</span>
        <span aria-label="result" className="text-sm text-ink" ref={resultRef}></span>
      </div>
    </>
  )
}

export default App
