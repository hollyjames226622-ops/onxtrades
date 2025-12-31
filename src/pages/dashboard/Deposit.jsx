import { useState, useEffect } from 'react'
import { Copy, Wallet, CheckCircle, Info, QrCode } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import './Deposit.css'

const Deposit = () => {
    const [loading, setLoading] = useState(true)
    const [walletConfig, setWalletConfig] = useState(null)
    const [copied, setCopied] = useState(false)
    const [selectedChain, setSelectedChain] = useState('btc') // 'btc' or 'eth'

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

            if (data) {
                setWalletConfig(data.value)
            }
        } catch (error) {
            console.error('Error fetching deposit info:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const currentAddress = selectedChain === 'btc' ? walletConfig?.btc_address : walletConfig?.eth_address
    const currentNetwork = selectedChain === 'btc' ? 'Bitcoin Network' : (walletConfig?.network || 'ERC-20')

    if (loading) return <div className="loading-screen">Loading Deposit Info...</div>

    return (
        <div className="deposit-container animate-fade-in">
            <div className="deposit-header">
                <h2>Fund Your Account</h2>
                <p>Transfer cryptocurrency to the secure wallet address below</p>
            </div>

            <div className="deposit-grid">
                {/* Network Selection */}
                <div className="deposit-card">
                    <h3>1. Select Asset</h3>
                    <div className="chain-selector">
                        <button
                            className={`chain-btn ${selectedChain === 'btc' ? 'active' : ''}`}
                            onClick={() => setSelectedChain('btc')}
                        >
                            <div className="chain-icon btc">₿</div>
                            <span>Bitcoin</span>
                        </button>
                        <button
                            className={`chain-btn ${selectedChain === 'eth' ? 'active' : ''}`}
                            onClick={() => setSelectedChain('eth')}
                        >
                            <div className="chain-icon eth">Ξ</div>
                            <span>Ethereum</span>
                        </button>
                    </div>
                </div>

                {/* Wallet Display */}
                <div className="deposit-card highlight">
                    <h3>2. Send Funds</h3>

                    {!currentAddress ? (
                        <div className="no-address">
                            <Info size={24} />
                            <p>Deposits for this asset are currently paused or not configured.</p>
                        </div>
                    ) : (
                        <div className="wallet-display">
                            <div className="qr-placeholder">
                                <QrCode size={64} style={{ opacity: 0.5 }} />
                                <span>Scan Code</span>
                            </div>

                            <div className="address-group">
                                <label>Wallet Address ({selectedChain.toUpperCase()})</label>
                                <div className="address-box">
                                    <span className="address-text">{currentAddress}</span>
                                    <button
                                        className="copy-btn"
                                        onClick={() => handleCopy(currentAddress)}
                                    >
                                        {copied ? <CheckCircle size={18} color="#34d399" /> : <Copy size={18} />}
                                    </button>
                                </div>
                                <div className="network-badge">
                                    <Info size={14} />
                                    <span>Send only <strong>{selectedChain.toUpperCase()}</strong> via <strong>{currentNetwork}</strong></span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="deposit-notice">
                <Info size={20} />
                <p>
                    Deposits typically take <strong>3 network confirmations</strong> to reflect in your balance.
                    If your deposit doesn't appear after 1 hour, please contact support with your transaction hash.
                </p>
            </div>
        </div>
    )
}

export default Deposit
