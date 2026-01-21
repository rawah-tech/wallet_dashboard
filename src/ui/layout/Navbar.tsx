import { NavLink } from "react-router-dom";

const base =
  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors";
const active = "bg-gray-300 text-white";
const inactive = "text-gray-700 hover:bg-gray-100";

function SideLink({
  to,
  label,
  end,
}: {
  to: string;
  label: string;
  end?: boolean;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `${base} ${isActive ? active : inactive}`}
    >
      <span className="h-2 w-2 rounded-full bg-current opacity-60" />
      {label}
    </NavLink>
  );
}

/**
 * Sidebar navigation (full height).
 */
export default function Navbar() {
  return (
    <aside className="h-full w-64 shrink-0 border-r bg-white">
      <div className="flex h-full flex-col p-4">
        {/* Brand */}
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gray-900 text-white">
            W
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">WalletDash</div>
            <div className="text-xs text-gray-500">Fintech Dashboard</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-2">
          <SideLink to="/" label="Dashboard" end />
          <SideLink to="/transfer" label="Transfer" />
          <SideLink to="/transactions" label="Transactions" />
        </nav>

        {/* Footer */}
        <div className="mt-auto px-2 pt-6 text-xs text-gray-500">
          v0.1 • Demo
        </div>
      </div>
    </aside>
  );
}
