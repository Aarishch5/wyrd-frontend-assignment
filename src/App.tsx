import React from "react";

const App = () => {
  return (
    <div>
      <main className="min-h-screen bg-(--page-bg) p-6 text-(--text-main)">
        <h1 className="text-3xl font-bold">All work</h1>

        <p className="mt-2 text-(--text-secondary)">Work across all clients</p>

        <div
          className="mt-6 rounded border border-(--border) bg-(--sidebar-bg) p-
    4"
        >
          <p className="text-(--overdue)">Overdue task</p>
          <p className="text-(--done)">Completed task</p>
        </div>
      </main>
    </div>
  );
};

export default App;
