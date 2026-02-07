import { Link } from "react-router-dom";
import TopNav from "../components/TopNav";
import LogoutButton from "../components/LogoutButton";
import PageHeader from "../components/PageHeader";

const AdminHome = () => {
  return (
    <div className="page">
      <TopNav title="Coursebook" subtitle="Admin control" rightSlot={<LogoutButton />} />
      <div className="content">
        <PageHeader
          title="Admin Dashboard"
          description="Create courses, track progress, and curate the helpbook."
          actionSlot={
            <Link className="btn primary" to="/admin/create-course">
              Create Course
            </Link>
          }
        />

        <div className="grid">
          <Link to="/admin/courses" className="card link-card">
            <h3>View Courses</h3>
            <p>See every course, progress bars, and archival status.</p>
          </Link>
          <Link to="/admin/helpbook" className="card link-card">
            <h3>Helpbook</h3>
            <p>Maintain the shared problem-solving library.</p>
          </Link>
          <Link to="/rules" className="card link-card">
            <h3>Immutable Rules</h3>
            <p>Read the non-negotiables that power this system.</p>
          </Link>
        </div>

        <div className="panel compact">
          <h2>Today’s Focus</h2>
          <ul className="list">
            <li>Draft the next course and lock the schedule.</li>
            <li>Review helpbook entries from yesterday.</li>
            <li>Check streaks before the 11:59 PM IST deadline.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;