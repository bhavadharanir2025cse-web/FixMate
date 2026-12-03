import { Link } from "react-router-dom";

const dashboardOptions = [
  {
    title: "My Devices",
    description: "Register devices and review their details and warranty.",
    to: "/products",
  },
  {
    title: "Report an Issue",
    description: "Open the issue reporting section.",
    to: "/report-issue",
  },
  {
    title: "Repair Records",
    description: "View the repair records section.",
    to: "/repair-records",
  },
  {
    title: "Service Suggestions",
    description: "Explore the service suggestions section.",
    to: "/suggestions",
  },
];

const Dashboard = () => (
  <section className="page-content">
    <header className="page-heading">
      <div>
        <p className="brand-eyebrow">FIXMATE</p>
        <h1>Dashboard</h1>
        <p className="muted-copy">Choose a section to continue.</p>
      </div>
    </header>
    <div className="dashboard-grid">
      {dashboardOptions.map((option) => (
        <Link className="dashboard-card" key={option.to} to={option.to}>
          <div>
            <h2>{option.title}</h2>
            <p>{option.description}</p>
          </div>
          <span aria-hidden="true">Open section</span>
        </Link>
      ))}
    </div>
  </section>
);

export default Dashboard;