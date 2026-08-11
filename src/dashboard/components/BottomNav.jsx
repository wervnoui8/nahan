import { h, Fragment } from "preact";

export default function BottomNav() {
  return (
    <Fragment>
      <nav
        class="md:hidden w-full mobile-bottom-nav flex justify-around items-center z-30 shrink-0"
        style="height:calc(4rem + env(safe-area-inset-bottom, 0px));padding-bottom:env(safe-area-inset-bottom, 0px);"
      >
        <button
          onclick="switchTab('overview')"
          id="mob-tab-overview"
          class="mobile-tab-item mobile-nav-item active flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_overview">
            Dashboard
          </span>
        </button>
        <button
          onclick="switchTab('info')"
          id="mob-tab-info"
          class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_info">
            Endpoints
          </span>
        </button>
        <button
          onclick="switchTab('network')"
          id="mob-tab-network"
          class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_status">
            Metrics
          </span>
        </button>
        <button
          onclick="switchTab('settings')"
          id="mob-tab-settings"
          class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_settings">
            System
          </span>
        </button>
        <button
          onclick="switchTab('advanced')"
          id="mob-tab-advanced"
          class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_adv">
            Advanced
          </span>
        </button>
        <button
          onclick="switchTab('logs')"
          id="mob-tab-logs"
          class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_logs">
            Logs
          </span>
        </button>
        <button
          onclick="switchTab('users')"
          id="mob-tab-users"
          class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_users">
            Clients
          </span>
        </button>
        <button
          onclick="switchTab('help')"
          id="mob-tab-help"
          class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400"
        >
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
            ></path>
          </svg>
          <span class="text-[10px] font-bold" data-i18n="tab_help">
            Help
          </span>
        </button>
      </nav>
    </Fragment>
  );
}
