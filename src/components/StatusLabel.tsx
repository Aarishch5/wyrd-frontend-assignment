import type { WorkStatus } from "../types";

interface StatusProps {
  status: WorkStatus;
}

const StatusLabel = ({ status }: StatusProps) => {
  let icon = "◆";
  let color = "text-(--accent)";
  let label = status.replace("_", " ");

  if (status === "todo") {
    icon = "▲";
    color = "text-(--text-secondary)";
    label = "To do";
  }

  if (status === "done") {
    icon = "●";
    color = "text-(--done)";
  }

  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs uppercase tracking-wider ${color}`}>
      <span aria-hidden="true" className="text-sm">{icon}</span>
      {label}
    </span>
  );
};

export default StatusLabel;
