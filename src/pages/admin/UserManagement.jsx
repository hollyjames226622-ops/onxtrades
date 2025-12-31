import { Search, Filter, Edit2, Ban, ShieldCheck, MoreVertical, ArrowUpRight, CheckCircle } from 'lucide-react'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import './UserManagement.css'

const UserManagement = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setUsers(data)
        } catch (error) {
            console.error('Error fetching users:', error.message)
        } finally {
            setLoading(false)
        }
    }

    const toggleStatus = async (userId, currentStatus) => {
        const newStatus = currentStatus === 'Active' ? 'Suspended' : 'Active'
        try {
            const { error } = await supabase
                .from('profiles')
                .update({ status: newStatus })
                .eq('id', userId)

            if (error) throw error
            setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u))
        } catch (error) {
            alert('Failed to update status: ' + error.message)
        }
    }

    return (
        <div className="user-management animate-fade-in">
            <div className="overview-header">
                <h2>User Authority</h2>
                <p>Global user directory and credential management.</p>
            </div>

            <div className="admin-card">
                <div className="table-controls">
                    <div className="admin-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Filter users by name, email or ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="table-actions">
                        <button className="btn-outline-admin">
                            <Filter size={14} />
                            Filters
                        </button>
                        <button className="btn-primary-admin">
                            Add User
                        </button>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>User / Identity</th>
                                <th>Balance</th>
                                <th>Tier</th>
                                <th>Status</th>
                                <th>Join Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.filter(u =>
                                u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                u.email?.toLowerCase().includes(searchTerm.toLowerCase())
                            ).map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        <div className="user-identity">
                                            <div className="user-avatar-sm">{user.full_name?.[0] || 'U'}</div>
                                            <div className="user-details">
                                                <span className="user-name">{user.full_name}</span>
                                                <span className="user-email">{user.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="admin-stat-value">${(user.balance || 0).toLocaleString()}</span>
                                    </td>
                                    <td>
                                        <div className={`tier-tag ${user.tier?.toLowerCase()}`}>
                                            {user.tier}
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`status-pill ${user.status?.toLowerCase()}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td><span className="dim-text">{new Date(user.created_at).toLocaleDateString()}</span></td>
                                    <td>
                                        <div className="action-group">
                                            <button className="action-btn edit" title="Edit User"><Edit2 size={14} /></button>
                                            <button
                                                className={`action-btn ${user.status === 'Active' ? 'ban' : 'activate'}`}
                                                title={user.status === 'Active' ? 'Suspend Account' : 'Activate Account'}
                                                onClick={() => toggleStatus(user.id, user.status)}
                                            >
                                                {user.status === 'Active' ? <Ban size={14} /> : <CheckCircle size={14} />}
                                            </button>
                                            <button className="action-btn" title="More Options"><MoreVertical size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="table-footer">
                    <span className="dim-text">Showing {users.length} platform users</span>
                    <div className="pagination">
                        <button disabled>&lt;</button>
                        <button className="active">1</button>
                        <button>2</button>
                        <button>3</button>
                        <button>...</button>
                        <button>&gt;</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserManagement
