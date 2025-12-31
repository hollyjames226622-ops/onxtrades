import { useState, useEffect } from 'react'
import { Save, Wallet, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import './AdminSettings.css'

const AdminSettings = () => {
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState(null)
    const [walletConfig, setWalletConfig] = useState({
        btc_address: '',
        eth_address: '',
        network: ''
    })

    useEffect(() => {
        fetchSettings()
    }, [])

    const fetchSettings = async () => {
        try {
            const { data, error } = await supabase
                .from('platform_settings')
                .select('value')
                .eq('key', 'crypto_wallet')
                .single()

            if (error) {
                if (error.code === 'PGRST116') {
                    // No settings found, use defaults
                    return
                }
                throw error
            }

            if (data) {
                setWalletConfig(data.value)
            }
        } catch (error) {
            console.error('Error fetching settings:', error)
            setMessage({ type: 'error', text: 'Failed to load settings' })
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setWalletConfig(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSaving(true)
        setMessage(null)

        try {
            const { error } = await supabase
                .from('platform_settings')
                .upsert({
                    key: 'crypto_wallet',
                    value: walletConfig,
                    updated_at: new Date()
                }, { onConflict: 'key' })

            if (error) throw error

            setMessage({ type: 'success', text: 'Wallet settings updated successfully' })

            // Clear message after 3 seconds
            setTimeout(() => setMessage(null), 3000)
        } catch (error) {
            console.error('Error saving settings:', error)
            setMessage({ type: 'error', text: 'Failed to save settings: ' + error.message })
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <div className="loading-screen admin">Loading Settings...</div>

    return (
        <div className="admin-settings-container animate-fade-in">
            <div className="settings-header">
                <div>
                    <h2>Platform Settings</h2>
                    <p>Manage global configurations and payment details</p>
                </div>
                <button className="refresh-btn" onClick={fetchSettings} disabled={loading}>
                    <RefreshCw size={18} className={loading ? 'spin' : ''} />
                </button>
            </div>

            {message && (
                <div className={`settings-alert ${message.type} animate-fade-in`}>
                    {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span>{message.text}</span>
                </div>
            )}

            <div className="settings-card">
                <div className="card-header">
                    <div className="header-icon">
                        <Wallet size={24} />
                    </div>
                    <div>
                        <h3>Crypto Deposit Configuration</h3>
                        <p>Set the wallet addresses displayed to users during deposit</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="settings-form">
                    <div className="form-group">
                        <label htmlFor="btc_address">Bitcoin (BTC) Address</label>
                        <input
                            type="text"
                            id="btc_address"
                            name="btc_address"
                            value={walletConfig.btc_address}
                            onChange={handleChange}
                            placeholder="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="eth_address">Ethereum (ETH / ERC-20) Address</label>
                        <input
                            type="text"
                            id="eth_address"
                            name="eth_address"
                            value={walletConfig.eth_address}
                            onChange={handleChange}
                            placeholder="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="network">Preferred Network / Notes</label>
                        <input
                            type="text"
                            id="network"
                            name="network"
                            value={walletConfig.network}
                            onChange={handleChange}
                            placeholder="e.g. ERC-20 Only, USDT (TRC-20)"
                            className="form-input"
                        />
                        <small className="form-hint">Display generic network instructions to avoiding lost funds.</small>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="save-btn" disabled={saving}>
                            <Save size={18} />
                            <span>{saving ? 'Saving Changes...' : 'Save Configuration'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AdminSettings
