import { NavLink } from "react-router-dom";
import type { Client } from "../types";

interface SidebarProps {
  clients: Client[];
  selectedClients: string[];
  onToggleClient: (name: string) => void;
}

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  `rounded px-2 py-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${
    isActive ? "font-semibold text-(--text-main)" : "text-(--text-secondary)"
  }`;

const Sidebar = ({ clients, selectedClients, onToggleClient }: SidebarProps) => {
  return (
    <div className="w-60 shrink-0 overflow-y-auto border-r border-(--border) bg-(--sidebar-bg) p-6">
      <h2 className="border-b border-(--border) pb-4 font-serif text-2xl italic">
        Workspace
      </h2>

      <nav aria-label="Main navigation" className="mt-6">
        <h3 className="text-xs uppercase tracking-widest text-(--text-secondary)">
          Production
        </h3>
        <div className="mt-3 flex flex-col gap-1">
          <NavLink to="/" end className={navLinkClassName}>
            All work
          </NavLink>
          <NavLink to="/shoots" className={navLinkClassName}>
            Shoots
          </NavLink>
          <NavLink to="/post" className={navLinkClassName}>
            Post
          </NavLink>
          <NavLink to="/deliveries" className={navLinkClassName}>
            Deliveries
          </NavLink>
        </div>

        <h3 className="mt-8 text-xs uppercase tracking-widest text-(--text-secondary)">
          Clients
        </h3>
        <ul className="mt-3 flex flex-col gap-1 text-(--text-secondary)">
          {clients.map((client) => (
            <li key={client.name}>
              <button
                type="button"
                onClick={() => onToggleClient(client.name)}
                aria-pressed={selectedClients.includes(client.name)}
                className={`w-full cursor-pointer rounded px-2 py-1 text-left outline-none focus-visible:outline-2 focus-visible:outline-(--accent) ${
                  selectedClients.includes(client.name)
                    ? "font-semibold text-(--text-main)"
                    : "text-(--text-secondary)"
                }`}
              >
                {client.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
