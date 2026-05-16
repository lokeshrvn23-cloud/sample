import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Home, Settings, LogOut, Building2 } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo-container">
        <Building2 size={32} />
        <span>HostelEase</span>
      </div>
      
      <nav className="nav-links">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink to="/rooms" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Home size={20} />
          Rooms
        </NavLink>
        <NavLink to="/students" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Users size={20} />
          Students
        </NavLink>
        
        <div style={{ flex: 1 }}></div>
        
        <NavLink to="/settings" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Settings size={20} />
          Settings
        </NavLink>
        <button className="nav-link" style={{ background: 'transparent', border: 'none', width: '100%', cursor: 'pointer', color: 'var(--danger)', marginTop: '0.5rem' }}>
          <LogOut size={20} />
          Logout
        </button>
        
        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          &copy; {new Date().getFullYear()} 24071a05j7
        </div>
      </nav>
    </aside>
  );
}
