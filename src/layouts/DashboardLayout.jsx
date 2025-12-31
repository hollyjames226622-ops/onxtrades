import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import {
    LayoutDashboard,
    TrendingUp,
    PieChart,
    Settings,
    LogOut,
    Bell,
    Search,
    ChevronRight,
    User
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'
import './Dashboard.css'

const DashboardLayout = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { user, profile, signOut, loading } = useAuth()

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login')
        }
    }, [user, loading, navigate])

    const menuItems = [
        { title: 'Overview', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { title: 'Deposit', icon: <TrendingUp size={20} />, path: '/dashboard/deposit' },
        { title: 'Trading', icon: <TrendingUp size={20} />, path: '/dashboard/trading' },
        { title: 'Portfolio', icon: <PieChart size={20} />, path: '/dashboard/portfolio' },
        { title: 'Settings', icon: <Settings size={20} />, path: '/dashboard/settings' },
    ]

    const handleLogout = async () => {
        await signOut()
        navigate('/')
    }

    if (loading) return <div className="loading-screen">Aligning Compass...</div>
    if (!user) return null

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="20" cy="20" r="18" stroke="url(#dashLogoGradient)" strokeWidth="2" />
                            <path d="M12 25L20 12L28 25" stroke="url(#dashLogoGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M16 20L20 14L24 20" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <defs>
                                <linearGradient id="dashLogoGradient" x1="0" y1="0" x2="40" y2="40">
                                    <stop stopColor="#00d4ff" />
                                    <stop offset="1" stopColor="#0099cc" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="logo-text">Onx<span className="logo-highlight">Trades</span></span>
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <Link
                            key={item.title}
                            to={item.path}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.title}</span>
                            {location.pathname === item.path && <ChevronRight size={16} className="active-indicator" />}
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button className="nav-item logout" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="dashboard-main">
                {/* Topbar */}
                <header className="dashboard-topbar">
                    <div className="search-bar">
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder="Search markets, assets..." />
                    </div>

                    <div className="topbar-actions">
                        <button className="topbar-btn">
                            <Bell size={20} />
                            <span className="notification-dot"></span>
                        </button>
                        <div className="user-profile">
                            <div className="user-info">
                                <span className="user-name">{profile?.full_name || 'Trader'}</span>
                                <span className="user-status">{(profile?.tier || 'Starter').charAt(0).toUpperCase() + (profile?.tier || 'Starter').slice(1)} Member</span>
                            </div>
                            <div className="user-avatar">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="dashboard-content">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default DashboardLayout
