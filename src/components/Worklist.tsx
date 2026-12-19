import { useEffect, useState } from "react";
import type { Client, Person, WorkItem } from "../types";

type TaskFilter = "all" | "overdue" | "blocked" | "today";

interface WorklistProps {
  workItems: WorkItem[];
  clients: Client[];
  people: Person[];
  today: string;
  selectedClients: string[];
}

const formatStatus = (status: WorkItem["status"]) =>
  status.charAt(0).toUpperCase() + status.slice(1).replace("_", " ");

const formatDueDate = (date: string) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const needsAttention = (item: WorkItem, today: string) => {
  if (item.status === "blocked") return true;
  if (item.status !== "done" && item.due <= today) return true;
  return false;
};

const Worklist = ({ workItems, clients, people, today, selectedClients }: WorklistProps) => {
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const getDetails = (item: WorkItem) => {
    const owners = item.owners.map((initials) => {
      const person = people.find((person) => person.initials === initials);
      if (person) return person.name;
      return initials;
    });

    const due = new Date(`${item.due}T00:00:00`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const firstRow = `ID: ${item.id} | Owners: ${owners.join(", ")}`;
    const secondRow = `Type: ${item.type} | Due: ${due}`;

    return firstRow + "\n" + secondRow;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(search.trim().toLowerCase());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const clientItems = workItems.filter((item) => {
    if (selectedClients.length === 0) return true;
    return selectedClients.includes(item.client);
  });

  const searchItems = clientItems.filter((item) =>
    item.title.toLowerCase().includes(searchTerm),
  );

  const overdueItems = searchItems.filter(
    (item) => item.status !== "done" && item.due < today,
  );
  const blockedItems = searchItems.filter((item) => item.status === "blocked");
  const dueTodayItems = searchItems.filter(
    (item) => item.status !== "done" && item.due === today,
  );

  const attentionItems = searchItems.filter((item) => needsAttention(item, today));
  const otherItems = searchItems.filter((item) => !needsAttention(item, today));
  const sortedWorkItems = [...attentionItems, ...otherItems];

  let visibleItems = sortedWorkItems;
  if (activeFilter === "overdue") visibleItems = overdueItems;
  if (activeFilter === "blocked") visibleItems = blockedItems;
  if (activeFilter === "today") visibleItems = dueTodayItems;

  const buttonClass = (filter: TaskFilter) =>
    `rounded border px-3 py-2 text-sm ${
      activeFilter === filter
        ? "border-(--accent) font-semibold text-(--text-main)"
        : "border-(--border) text-(--text-secondary)"
    }`;

  return (
    <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-10 py-6">
      <p className="text-xs uppercase tracking-widest text-(--text-secondary)">
        Production
      </p>
      <h1 className="mt-3 font-serif text-3xl font-normal text-(--text-main)">
        All work
      </h1>
      <p className="mt-1 font-serif text-lg italic text-(--text-secondary)">
        {workItems.length} items across {clients.length} clients
      </p>
      <div
        aria-hidden="true"
        className="mt-10 border-b-4 border-double border-(--border)"
      />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={buttonClass("all")}
          onClick={() => setActiveFilter("all")}
        >
          Show all ({searchItems.length})
        </button>
        <button
          type="button"
          className={buttonClass("overdue")}
          onClick={() => setActiveFilter("overdue")}
        >
          Overdue ({overdueItems.length})
        </button>
        <button
          type="button"
          className={buttonClass("blocked")}
          onClick={() => setActiveFilter("blocked")}
        >
          Blocked ({blockedItems.length})
        </button>
        <button
          type="button"
          className={buttonClass("today")}
          onClick={() => setActiveFilter("today")}
        >
          Due today ({dueTodayItems.length})
        </button>
        <div className="ml-auto w-full sm:w-64">
          <label htmlFor="task-search" className="sr-only">
            Search tasks
          </label>
          <input
            id="task-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title"
            className="w-full rounded border border-(--border) bg-(--page-bg) px-3 py-2 text-sm text-(--text-main) placeholder:text-(--text-secondary) focus:outline-2 focus:outline-(--accent)"
          />
        </div>
      </div>
      <p className="mt-4 text-sm text-(--text-secondary)">
        Showing {visibleItems.length} items
      </p>
      <div className="mt-[15px] min-h-0 flex-1 overflow-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="sticky top-0 bg-(--page-bg)">
            <tr className="border-b border-(--border) text-xs uppercase tracking-widest text-(--text-secondary)">
              <th className="px-3 py-3 font-medium">Title</th>
              <th className="px-3 py-3 font-medium">Client / brand</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Priority</th>
              <th className="px-3 py-3 font-medium">Owner</th>
              <th className="px-3 py-3 font-medium">Due</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-(--text-secondary)">
                  No tasks match these filters.
                </td>
              </tr>
            )}
            {visibleItems.map((item) => (
              <tr key={item.id} className="border-b border-(--border)">
                <td className="px-3 py-3">
                  <span title={getDetails(item)} className="cursor-default">
                    {item.title}
                  </span>
                  <div className="mt-1 flex flex-wrap gap-x-3 text-xs font-medium">
                    {item.status !== "done" && item.due < today && (
                      <span className="text-(--overdue)">Overdue</span>
                    )}
                    {item.status === "blocked" && (
                      <span className="text-(--accent)">Blocked</span>
                    )}
                    {item.status !== "done" && item.due === today && (
                      <span className="text-(--accent)">Due today</span>
                    )}
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="block">{item.client}</span>
                  <span className="mt-1 block text-sm text-(--text-secondary)">
                    {item.brand}
                  </span>
                </td>
                <td className="px-3 py-3">{formatStatus(item.status)}</td>
                <td className="px-3 py-3">{item.priority}</td>
                <td className="px-3 py-3">{item.owners.join(" · ")}</td>
                <td className="px-3 py-3">{formatDueDate(item.due)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Worklist;
