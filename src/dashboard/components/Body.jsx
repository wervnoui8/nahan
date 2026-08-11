/**
 * Dashboard body markup (composition root).
 *
 * Each section is rendered by its own component file under components/.
 */
import { h } from "preact";
import TopBar from "./TopBar.jsx";
import LoginScreen from "./LoginScreen.jsx";
import Sidebar from "./Sidebar.jsx";
import MainContent from "./MainContent.jsx";
import BottomNav from "./BottomNav.jsx";
import Modals from "./Modals.jsx";
import { CURRENT_VERSION, DB_WARNING } from "./constants.jsx";

// Re-export for backward compatibility (src/index.js imports these)
export { CURRENT_VERSION, DB_WARNING };

export default function Body() {
  return (
    <body class="text-[var(--color-text)] h-[100dvh] flex flex-col md:flex-row overflow-hidden selection:bg-primary selection:text-white transition-colors duration-300 bg-[var(--color-bg)]">
      <TopBar />
      <LoginScreen />
      <div
        id="dash-box"
        class="hidden w-full h-full flex-col md:flex-row relative dash-box-native"
        style="padding-top: env(safe-area-inset-top, 0px);"
      >
        <Sidebar />
        <MainContent />
        <BottomNav />
      </div>
      <Modals />
    </body>
  );
}
