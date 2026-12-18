const Worklist = () => {
  return (
    <main className="min-w-0 flex-1 px-10 py-6">
      <p className="text-xs uppercase tracking-widest text-(--text-secondary)">
        Production
      </p>
      <h1 className="mt-3 font-serif text-3xl font-normal text-(--text-main)">
        All work
      </h1>
      <p className="mt-1 font-serif text-lg italic text-(--text-secondary)">
        50 items across 5 clients
      </p>
      <div
        aria-hidden="true"
        className="mt-10 border-b-4 border-double border-(--border)"
      />
    </main>
  );
};

export default Worklist;
