export type WorkStatus = "todo" | "in_progress" | "client_review" | "blocked" | "done";

export type WorkPriority = "low" | "normal" | "high" | "urgent";

export interface WorkItem {
  id: string;
  title: string;
  client: string;
  brand: string;
  type: string;
  status: WorkStatus;
  priority: WorkPriority;
  owners: string[];
  due: string;
}

export interface WorkItemsData {
  today: string;
  items: WorkItem[];
}

export interface Person {
  initials: string;
  name: string;
  role: string;
}

export interface Client {
  name: string;
  brands: string[];
}

export interface PeopleAndClientsData {
  people: Person[];
  clients: Client[];
}
