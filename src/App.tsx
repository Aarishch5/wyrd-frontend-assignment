import Sidebar from "./components/Sidebar";
import Worklist from "./components/Worklist";

const App = () => {
  return (
    <div className="flex min-h-screen bg-(--page-bg) text-(--text-main)">
      <Sidebar />
      <Worklist />
    </div>
  );
};

export default App;
