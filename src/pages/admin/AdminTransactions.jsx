import { ArrowUpRight, ArrowDownRight, Search, Download, Filter, Calendar } from 'lucide-react'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'

const AdminTransactions = () => {
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        fetchTransactions()
    }, [])

    const fetchTransactions = async () => {
        try {
            const { data, error } = await supabase
                .from('transactions')
                .select(`
                    *,
                    profiles (
                        full_name
                    )
                `)
                .order('created_at', { ascending: false })

            if (error) throw error
            setTransactions(data.map(tx => ({
                id: tx.id.slice(0, 8).toUpperCase(),
                user: tx.profiles?.full_name || 'Unknown',
                type: tx.type.charAt(0).toUpperCase() + tx.type.slice(1),
                amount: (tx.type === 'withdrawal' || tx.type === 'trade' && tx.amount < 0) ? `-$${Math.abs(tx.amount).toLocaleString()}` : `+$${tx.amount.toLocaleString()}`,
                method: tx.method,
                status: tx.status.charAt(0).toUpperCase() + tx.status.slice(1),
                date: new Date(tx.created_at).toLocaleString(),
                rawAmount: tx.amount
            })))
        } catch (error) {
            console.error('Error fetching transactions:', error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="admin-transactions animate-fade-in">
            <div className="overview-header">
                <h2>Global Ledger</h2>
                <p>Master record of all platform-wide financial activity and trade logs.</p>
            </div>

            <div className="admin-card">
                <div className="table-controls">
                    <div className="admin-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search by TXID or user name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="table-actions">
                        <button className="btn-outline-admin"><Calendar size={14} /> Date</button>
                        <button className="btn-outline-admin"><Filter size={14} /> All Types</button>
                        <button className="btn-primary-admin"><Download size={14} /> Export CSV</button>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>User Identity</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Timestamp</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.filter(tx =>
                                tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                tx.user.toLowerCase().includes(searchTerm.toLowerCase())
                            ).map((tx) => (
                                <tr key={tx.id}>
                                    <td><span style={{ fontFamily: 'monospace', color: '#ffd700' }}>TX-{tx.id}</span></td>
                                    <td><span style={{ fontWeight: '600' }}>{tx.user}</span></td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                                            {tx.type === 'Deposit' ? <ArrowUpRight size={14} color="#00ff88" /> : tx.type === 'Withdrawal' ? <ArrowDownRight size={14} color="#ff4d4d" /> : <div style={{ width: 14, height: 14, borderRadius: '50%', border: '1px solid #ffd700' }}></div>}
                                            {tx.type}
                                        </div>
                                    </td>
                                    <td><span className="admin-stat-value">{tx.amount}</span></td>
                                    <td><span className="dim-text">{tx.method}</span></td>
                                    <td>
                                        <span className={`status-pill ${tx.status.toLowerCase()}`}>
                                            {tx.status}
                                        </span>
                                    </td>
                                    <td><span className="dim-text" style={{ fontSize: '11px' }}>{tx.date}</span></td>
                                </tr>
                            ))}
                            {transactions.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-dim)' }}>
                                        No transactions found in system logs.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminTransactions
