import { Link, useNavigate } from 'react-router-dom'
import { UserPlus, ArrowLeft, Mail, Lock, User, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import './Auth.css'

const SignUp = () => {
    const navigate = useNavigate()
    const [accountType, setAccountType] = useState('starter')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const formData = new FormData(e.target)
        const email = formData.get('email')
        const password = formData.get('password')
        const confirm = formData.get('confirm')
        const fullName = formData.get('fullname')

        if (password !== confirm) {
            setError('Passwords do not match')
            setLoading(false)
            return
        }

        try {
            const { data, error: signUpError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                        tier: accountType
                    }
                }
            })

            if (signUpError) throw signUpError

            // Redirect to dashboard (profile will be created by trigger)
            navigate('/dashboard')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-bg">
                <div className="auth-gradient"></div>
                <div className="auth-particles">
                    {[...Array(15)].map((_, i) => (
                        <div key={i} className="particle" style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`
                        }}></div>
                    ))}
                </div>
            </div>

            <div className="auth-content">
                <Link to="/" className="back-link">
                    <ArrowLeft size={20} />
                    <span>Back to Landing</span>
                </Link>

                <div className="auth-card animate-fade-in-up wide">
                    <div className="auth-header">
                        <div className="auth-logo">
                            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="20" cy="20" r="18" stroke="url(#authLogoGradient2)" strokeWidth="2" />
                                <path d="M12 25L20 12L28 25" stroke="url(#authLogoGradient2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M16 20L20 14L24 20" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <defs>
                                    <linearGradient id="authLogoGradient2" x1="0" y1="0" x2="40" y2="40">
                                        <stop stopColor="#00d4ff" />
                                        <stop offset="1" stopColor="#0099cc" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <h1>Launch Your Journey</h1>
                        <p>Join 300,000+ traders worldwide</p>
                        {error && <div className="auth-error-msg">{error}</div>}
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div className="input-group">
                                <label htmlFor="fullname">Full Name</label>
                                <div className="input-wrapper">
                                    <User size={18} className="input-icon" />
                                    <input type="text" id="fullname" name="fullname" placeholder="John Doe" required />
                                </div>
                            </div>

                            <div className="input-group">
                                <label htmlFor="email">Email Address</label>
                                <div className="input-wrapper">
                                    <Mail size={18} className="input-icon" />
                                    <input type="email" id="email" name="email" placeholder="name@example.com" required />
                                </div>
                            </div>

                            <div className="input-group">
                                <label htmlFor="password">Create Password</label>
                                <div className="input-wrapper">
                                    <Lock size={18} className="input-icon" />
                                    <input type="password" id="password" name="password" placeholder="••••••••" required />
                                </div>
                            </div>

                            <div className="input-group">
                                <label htmlFor="confirm">Confirm Password</label>
                                <div className="input-wrapper">
                                    <ShieldCheck size={18} className="input-icon" />
                                    <input type="password" id="confirm" name="confirm" placeholder="••••••••" required />
                                </div>
                            </div>
                        </div>

                        <div className="account-selection">
                            <label>Select Account Tier</label>
                            <div className="selection-grid">
                                {['starter', 'classic', 'platinum'].map((tier) => (
                                    <button
                                        key={tier}
                                        type="button"
                                        className={`tier-btn ${accountType === tier ? 'active' : ''}`}
                                        onClick={() => setAccountType(tier)}
                                    >
                                        <span className="tier-name">{tier}</span>
                                        <span className="tier-check">✓</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="auth-terms">
                            <input type="checkbox" id="terms" required />
                            <label htmlFor="terms">I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a></label>
                        </div>

                        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                            <UserPlus size={20} />
                            <span>{loading ? 'Processing Mission...' : 'Create Mission Account'}</span>
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>Already have an account? <Link to="/login">Sign In</Link></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignUp
