import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import {
    ShieldCheck,
    Users,
    History,
    Settings,
    LogOut,
    Bell,
    Search,
    ChevronRight,
    Database,
    BarChart3,
    Globe
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'
import './Admin.css'

const AdminLayout = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { user, profile, signOut, loading } = useAuth()

    useEffect(() => {
        if (!loading) {
            if (!user) {
                navigate('/login')
            } else if (profile && profile.role !== 'admin') {
                navigate('/dashboard')
            }
        }
    }, [user, profile, loading, navigate])

    const menuItems = [
        { title: 'System Overview', icon: <BarChart3 size={20} />, path: '/admin' },
        { title: 'User Management', icon: <Users size={20} />, path: '/admin/users' },
        { title: 'Global Transactions', icon: <History size={20} />, path: '/admin/transactions' },
        { title: 'Platform Settings', icon: <Settings size={20} />, path: '/admin/settings' },
    ]

    const handleLogout = async () => {
        await signOut()
        navigate('/')
    }

    if (loading) return <div className="loading-screen admin">Authorizing Console...</div>
    if (!user || profile?.role !== 'admin') return null

    return (
        <div className="admin-container">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <div className="admin-logo-icon">
                            <ShieldCheck size={24} />
                        </div>
                        <span className="logo-text">Onx <span className="logo-highlight">Admin</span></span>
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-group-label">Core Control</div>
                    {menuItems.map((item) => (
                        <Link
                            key={item.title}
                            to={item.path}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span>{item.title}</span>
                            {location.pathname === item.path && <div className="active-blob"></div>}
                        </Link>
                    ))}

                    <div className="nav-group-label">System Health</div>
                    <Link to="/admin/logs" className="nav-item">
                        <Database size={20} />
                        <span>Server Logs</span>
                    </Link>
                    <Link to="/admin/network" className="nav-item">
                        <Globe size={20} />
                        <span>Network Node</span>
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <div className="admin-profile-mini">
                        <div className="admin-avatar">{profile?.full_name?.charAt(0) || 'A'}</div>
                        <div className="admin-info">
                            <span className="admin-name">{profile?.full_name || 'Admin'}</span>
                            <span className="admin-role">{(profile?.role || 'user').toUpperCase()} Access</span>
                        </div>
                    </div>
                    <button className="nav-item logout" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Exit Console</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="admin-main">
                {/* Topbar */}
                <header className="admin-topbar">
                    <div className="admin-breadcrumb">
                        <span className="dim">Terminal</span>
                        <ChevronRight size={14} />
                        <span>{menuItems.find(m => m.path === location.pathname)?.title || 'Overview'}</span>
                    </div>

                    <div className="topbar-actions">
                        <div className="system-status">
                            <span className="status-dot online"></span>
                            <span>Cloud Engine Online</span>
                        </div>
                        <button className="topbar-btn">
                            <Bell size={20} />
                            <span className="notification-badge">3</span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="admin-content">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default AdminLayout
