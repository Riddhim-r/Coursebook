import { Link } from 'react-router-dom'
import TopNav from '../components/TopNav'
import LogoutButton from '../components/LogoutButton'
import PageHeader from '../components/PageHeader'

const UserHome = () => {
  return (
    <div className="page">
      <TopNav title="Coursebook" subtitle="User workspace" rightSlot={<LogoutButton />} />
      <div className="content">
        <PageHeader
          title="User Dashboard"
          description="Follow the plan, finish the checklist, archive the course."
          actionSlot={
            <Link className="btn primary" to="/user/courses">
              View Courses
            </Link>
          }
        />

        <div className="grid">
          <Link to="/user/helpbook" className="card link-card">
            <h3>Helpbook</h3>
            <p>Search, add, and refine troubleshooting steps.</p>
          </Link>
          <Link to="/rules" className="card link-card">
            <h3>Rules</h3>
            <p>Deadlines, locks, and the no-edit promise.</p>
          </Link>
        </div>

        <div className="panel compact">
          <h2>Quick Reminders</h2>
          <ul className="list">
            <li>Check off before the deadline to keep momentum.</li>
            <li>Notes are yours forever, even after archive.</li>
            <li>Grace period ends the next day at 11:59 PM IST.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default UserHome