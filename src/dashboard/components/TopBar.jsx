import { h, Fragment } from "preact";
import { CURRENT_VERSION } from "./constants.jsx";

export default function TopBar() {
  return (
    <Fragment>
      {/* Global Controls */}
      <div class="fixed top-4 end-4 md:top-5 md:end-5 flex items-center gap-2 z-50">
        <span
          id="top-version-badge"
          class="hidden md:inline-block px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold"
          style="background: color-mix(in srgb, var(--color-primary) 12%, transparent); border: 1px solid color-mix(in srgb, var(--color-primary) 25%, transparent); color: var(--color-primary);"
        >
          v{CURRENT_VERSION}
        </span>
        <a
          href="https://github.com/itsyebekhe/nahan"
          id="github-link-btn"
          target="_blank"
          class="hidden md:inline-flex btn-top-bar p-2 rounded-xl transition-all"
          style="background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text-muted);"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              fill-rule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              clip-rule="evenodd"
            ></path>
          </svg>
        </a>
        <button
          onclick="toggleLang()"
          id="lang-toggle"
          class="btn-top-bar px-3 py-1.5 rounded-xl text-sm font-bold transition-all"
          style="background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text);"
        >
          EN
        </button>
        <button
          onclick="toggleTheme()"
          class="btn-top-bar p-2 rounded-xl transition-all"
          style="background: var(--color-surface); border: 1px solid var(--color-border); color: #f59e0b;"
        >
          <svg
            class="w-4 h-4 hidden dark:block"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            ></path>
          </svg>
          <svg
            class="w-4 h-4 block dark:hidden"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            ></path>
          </svg>
        </button>
        <button
          onclick="logout()"
          id="btn-logout-mob"
          class="hidden md:hidden p-2 rounded-xl transition-all"
          style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);color:#f87171;"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            ></path>
          </svg>
        </button>
      </div>
    </Fragment>
  );
}
