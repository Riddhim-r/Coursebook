import { Link } from 'react-router-dom'

const rules = [
  'No courses can be deleted — ever.',
  'No editing course content or deadlines after final save.',
  'Deadlines always at 11:59 PM IST.',
  'Content locks 1 day after deadline (grace period).',
  'Check-off locks content but can be reversed before deadline.',
  'Final test submission archives the course permanently.',
  'No sharing or exporting outside the app.',
  'No AI features.',
  'No monetization or publicity features.',
  'Exactly 1 admin + 1 user — no more.',
]

const Rules = () => {
  return (
    <div className="page">
      <header className="top-nav">
        <div className="brand">
          <span className="brand-text">Coursebook</span>
        </div>
        <div className="nav-actions">
          <Link className="btn ghost" to="/">
            Home
          </Link>
        </div>
      </header>

      <div className="content">
        <div className="page-header">
          <div>
            <h1>Immutable Rules</h1>
            <p>The contract that powers Coursebook. These cannot be changed.</p>
          </div>
        </div>

        <div className="card rules-card">
          <ol className="rules">
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default Rules