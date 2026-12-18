import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Worklist from "./components/Worklist";

const SimplePage = ({ title }: { title: string }) => (
  <main className="min-w-0 flex-1 px-10 py-6">
    <p className="text-xs uppercase tracking-widest text-(--text-secondary)">
      Production
    </p>
    <h1 className="mt-3 font-serif text-3xl font-normal text-(--text-main)">
      {title}
    </h1>
  </main>
);

const App = () => {
  return (
    <div className="flex min-h-screen bg-(--page-bg) text-(--text-main)">
      <Sidebar />
      <Routes>
        <Route path="/" element={<Worklist />} />
        <Route path="/shoots" element={<SimplePage title="Shoots" />} />
        <Route path="/post" element={<SimplePage title="Post" />} />
        <Route path="/deliveries" element={<SimplePage title="Deliveries" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;
