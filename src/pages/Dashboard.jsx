import { Users, Home, AlertCircle, Wallet } from 'lucide-react';

export default function Dashboard() {
  const recentActivities = [
    { id: 1, action: "New student John Doe checked in to Room 101", time: "2 hours ago" },
    { id: 2, action: "Maintenance request resolved for Room 205", time: "5 hours ago" },
    { id: 3, action: "Fee payment received from Sarah Smith", time: "1 day ago" },
    { id: 4, action: "Room 302 marked as vacant", time: "2 days ago" },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <button className="btn btn-primary">Download Report</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <h3>Total Students</h3>
            <p>248</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon secondary">
            <Home size={24} />
          </div>
          <div className="stat-content">
            <h3>Available Rooms</h3>
            <p>12</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon warning">
            <AlertCircle size={24} />
          </div>
          <div className="stat-content">
            <h3>Pending Requests</h3>
            <p>5</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon danger">
            <Wallet size={24} />
          </div>
          <div className="stat-content">
            <h3>Unpaid Fees</h3>
            <p>18</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Recent Activities</h2>
        <div className="table-container">
          <table style={{ width: '100%' }}>
            <tbody>
              {recentActivities.map(activity => (
                <tr key={activity.id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--primary)' }}></div>
                    {activity.action}
                  </td>
                  <td style={{ color: 'var(--text-muted)', textAlign: 'right' }}>
                    {activity.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
