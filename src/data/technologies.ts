export interface TechnologyItem {
  id: string;
  name: string;
  category: string;
  accent: string;
}

export const technologies: TechnologyItem[] = [
  { id: "java", name: "Java", category: "Enterprise Runtime", accent: "#F89820" },
  { id: "linux", name: "Linux", category: "Operating System", accent: "#FCC624" },
  { id: "sql", name: "SQL", category: "Database Querying", accent: "#3B82F6" },
  { id: "oracle", name: "Oracle", category: "Relational Database", accent: "#F80000" },
  { id: "plsql", name: "PL/SQL", category: "Procedural SQL", accent: "#22D3EE" },
  { id: "dynatrace", name: "Dynatrace", category: "Monitoring & APM", accent: "#1496FF" },
  { id: "appdynamics", name: "AppDynamics", category: "Observability", accent: "#6F42C1" },
  { id: "grafana", name: "Grafana", category: "Metrics & Dashboards", accent: "#F46800" },
  { id: "jira", name: "Jira", category: "Ticketing & Tracking", accent: "#2684FF" },
  { id: "salesforce", name: "Salesforce", category: "Service Management", accent: "#00A1E0" },
  { id: "datadog", name: "Datadog", category: "Logs & Monitoring", accent: "#632CA6" },
  { id: "sumologic", name: "Sumo Logic", category: "Log Analytics", accent: "#3B82F6" },
  { id: "rest-api", name: "REST API", category: "Web Integration", accent: "#22D3EE" },
  { id: "shell-scripting", name: "Shell Scripting", category: "Automation", accent: "#10B981" },
];
