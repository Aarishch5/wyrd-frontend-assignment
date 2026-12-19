import { useState } from "react";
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
  const [open, setOpen] = useState(false);

  return (
    <div className="max-h-[50dvh] shrink-0 overflow-y-auto border-b border-(--border) bg-(--sidebar-bg) p-4 md:max-h-none md:w-60 md:border-r md:border-b-0 md:p-6">
      <div className="flex flex-wrap items-center gap-3 border-b border-(--border) pb-4">
        <h2 className="flex-1 font-serif text-2xl italic">Workspace</h2>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="sidebar-nav"
          className="rounded border border-(--border) px-3 py-2 text-sm md:hidden"
        >
          {open ? "Close menu" : "Menu"}
        </button>
      </div>

      <nav id="sidebar-nav" aria-label="Main navigation" className={`mt-6 ${open ? "block" : "hidden"} md:block`}>
        <h3 className="text-xs uppercase tracking-widest text-(--text-secondary)">
          Production
        </h3>
        <div className="mt-3 flex flex-col gap-1">
          <NavLink to="/" end className={navLinkClassName} onClick={() => setOpen(false)}>
            All work
          </NavLink>
          <NavLink to="/shoots" className={navLinkClassName} onClick={() => setOpen(false)}>
            Shoots
          </NavLink>
          <NavLink to="/post" className={navLinkClassName} onClick={() => setOpen(false)}>
            Post
          </NavLink>
          <NavLink to="/deliveries" className={navLinkClassName} onClick={() => setOpen(false)}>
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
