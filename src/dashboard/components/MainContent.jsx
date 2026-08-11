import { h, Fragment } from "preact";

import SaveBar from "./SaveBar.jsx";
import UpdateBanner from "./UpdateBanner.jsx";
import OverviewView from "./OverviewView.jsx";
import InfoView from "./InfoView.jsx";
import NetworkView from "./NetworkView.jsx";
import SettingsView from "./SettingsView.jsx";
import AdvancedView from "./AdvancedView.jsx";
import UsersView from "./UsersView.jsx";
import AddUserView from "./AddUserView.jsx";
import EditUserView from "./EditUserView.jsx";
import LogsView from "./LogsView.jsx";
import HelpView from "./HelpView.jsx";

export default function MainContent() {
  return (
    <Fragment>
      <main class="flex-1 flex flex-col h-full overflow-hidden">
        <header class="h-14 md:h-24 shrink-0 flex items-center px-4 md:px-10 z-10 pt-[env(safe-area-inset-top,0px)] md:pt-0 bg-[var(--color-surface)] backdrop-blur-xl border-b border-[var(--color-border)]">
          <h2
            id="view-title"
            class="text-lg md:text-3xl font-black text-slate-800 dark:text-white mt-0 md:mt-2"
          >
            Overview
          </h2>
        </header>
        {/* Scrollable Content */}
        <div class="scroll-content flex-1 overflow-y-auto p-4 md:p-10">
          <div class="max-w-4xl mx-auto space-y-6 fade-in">
            <UpdateBanner />
            <OverviewView />
            <InfoView />
            <NetworkView />
            <SettingsView />
            <AdvancedView />
            <UsersView />
            <AddUserView />
            <EditUserView />
            <LogsView />
            <HelpView />
          </div>
        </div>
        {/* Save Bar (Docked to bottom of main content) */}
        <SaveBar />
      </main>
    </Fragment>
  );
}
