import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Worklist from "./components/Worklist";
import ThemeToggle from "./components/ThemeToggle";
import type { PeopleAndClientsData, WorkItemsData } from "./types";
import workItemsUrl from "../data/work-items.json?url";
import peopleUrl from "../data/people-and-clients.json?url";

interface AppData {
  workItems: WorkItemsData;
  peopleAndClients: PeopleAndClientsData;
}

const SimplePage = ({ title }: { title: string }) => (
  <main className="min-h-0 min-w-0 flex-1 overflow-auto px-4 py-6 md:px-10">
    <p className="text-xs uppercase tracking-widest text-(--text-secondary)">
      Production
    </p>
    <h1 className="mt-3 font-serif text-3xl font-normal text-(--text-main)">
      {title}
    </h1>
  </main>
);

interface PageContentProps {
  data: AppData | null;
  error: string;
  selectedClients: string[];
}

const PageContent = ({ data, error, selectedClients }: PageContentProps) => {
  if (error) {
    return (
      <main className="min-h-0 min-w-0 flex-1 overflow-auto px-4 py-6 md:px-10">
        <h1 className="font-serif text-3xl text-(--text-main)">
          Couldn't load the data
        </h1>
        <p className="mt-2 text-(--text-secondary)">{error}</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="min-h-0 min-w-0 flex-1 overflow-auto px-4 py-6 text-(--text-secondary) md:px-10">
        Loading work...
      </main>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Worklist
            workItems={data.workItems.items}
            clients={data.peopleAndClients.clients}
            people={data.peopleAndClients.people}
            today={data.workItems.today}
            selectedClients={selectedClients}
          />
        }
      />
      <Route path="/shoots" element={<SimplePage title="Shoots" />} />
      <Route path="/post" element={<SimplePage title="Post" />} />
      <Route path="/deliveries" element={<SimplePage title="Deliveries" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App = () => {
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState("");
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const navigate = useNavigate();

  const toggleClient = (name: string) => {
    setSelectedClients((currentClients) => {
      if (currentClients.includes(name)) {
        return currentClients.filter((client) => client !== name);
      }
      return [...currentClients, name];
    });
    navigate("/");
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const workItemsResponse = await fetch(workItemsUrl);
        const peopleResponse = await fetch(peopleUrl);

        if (!workItemsResponse.ok || !peopleResponse.ok) {
          throw new Error();
        }

        const workItems: WorkItemsData = await workItemsResponse.json();
        const peopleAndClients: PeopleAndClientsData =
          await peopleResponse.json();

        setData({ workItems, peopleAndClients });
      } catch {
        setError("Couldn't load the data");
      }
    };

    void getData();
  }, []);

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-(--page-bg) text-(--text-main) md:flex-row">
      <div className="z-10 flex shrink-0 justify-end px-4 py-2 md:absolute md:top-6 md:right-10 md:p-0">
        <ThemeToggle />
      </div>
      <Sidebar
        clients={data?.peopleAndClients.clients ?? []}
        selectedClients={selectedClients}
        onToggleClient={toggleClient}
      />
      <PageContent data={data} error={error} selectedClients={selectedClients} />
    </div>
  );
};

export default App;
