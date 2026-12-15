<template>
  <header class="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-mauve focus:px-3 focus:py-2 focus:text-crust"
      >Skip to content</a
    >
    <div class="flex items-center gap-2.5">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#313244" />
        <rect x="9" y="14" width="14" height="11" rx="2.5" fill="#cba6f7" />
        <path d="M12 14v-2.5a4 4 0 0 1 8 0V14" fill="none" stroke="#cba6f7" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="16" cy="19.5" r="1.8" fill="#11111b" />
      </svg>
      <span class="text-[0.95rem] font-semibold tracking-tight text-text">Generator-Hash</span>
    </div>

    <a
      href="https://github.com/userlg/Generator-Hash"
      target="_blank"
      rel="noopener noreferrer"
      class="press inline-flex h-10 items-center gap-2 rounded-xl border border-surface-0 px-3 text-sm text-subtext-1 hover:border-surface-1 hover:bg-surface-0 hover:text-text"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"
        />
      </svg>
      <span class="hidden sm:inline">Source on GitHub</span>
      <span class="sm:hidden">GitHub</span>
    </a>
  </header>
</template>
