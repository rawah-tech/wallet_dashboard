import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

/**
 * Full-screen dashboard layout:
 * - Fixed sidebar on the left
 * - Main content on the right
 * - Uses full viewport height (h-screen)
 */
export default function AppLayout() {
  return (
    <div className="h-screen w-full overflow-hidden bg-gray-50 text-gray-900">
      <div className="flex h-full">
        <Navbar />

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="mx-auto max-w-6xl p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
