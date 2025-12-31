import { Link, useNavigate } from 'react-router-dom'
import { LogIn, ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import './Auth.css'

const Login = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const formData = new FormData(e.target)
        const email = formData.get('email')
        const password = formData.get('password')

        try {
            console.log('--- LOGIN DEBUG START ---')
            console.log('Supabase URL:', supabase.supabaseUrl)
            console.log('Attempting login for:', email)

            const { data, error: signInError } = await supabase.auth.signInWithPassword({
                email,
                password
            })

            console.log('Supabase Response:', { data, error: signInError })

            if (signInError) throw signInError

            console.log('Login successful. User:', data.user?.id)

            // Fetch profile to check role
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', data.user.id)
                .single()

            if (profileError) {
                console.error('Error fetching role:', profileError)
                // Default to dashboard on error, or handle gracefully
                navigate('/dashboard')
                return
            }

            if (profile?.role === 'admin') {
                navigate('/admin')
            } else {
                navigate('/dashboard')
            }
        } catch (err) {
            console.error('Login EXCEPTION:', err)
            setError(err.message)
        } finally {
            console.log('--- LOGIN DEBUG END ---')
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
                    <span>Back to Mission Control</span>
                </Link>

                <div className="auth-card animate-fade-in-up">
                    <div className="auth-header">
                        <div className="auth-logo">
                            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="20" cy="20" r="18" stroke="url(#authLogoGradient)" strokeWidth="2" />
                                <path d="M12 25L20 12L28 25" stroke="url(#authLogoGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M16 20L20 14L24 20" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <defs>
                                    <linearGradient id="authLogoGradient" x1="0" y1="0" x2="40" y2="40">
                                        <stop stopColor="#00d4ff" />
                                        <stop offset="1" stopColor="#0099cc" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <h1>Welcome Back</h1>
                        <p>Access your OnxTrades dashboard</p>
                        {error && <div className="auth-error-msg">{error}</div>}
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="email">Email Address</label>
                            <div className="input-wrapper">
                                <Mail size={18} className="input-icon" />
                                <input type="email" id="email" name="email" placeholder="name@example.com" required />
                            </div>
                        </div>

                        <div className="input-group">
                            <div className="label-row">
                                <label htmlFor="password">Password</label>
                                <a href="#reset" className="forgot-password">Forgot?</a>
                            </div>
                            <div className="input-wrapper">
                                <Lock size={18} className="input-icon" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    className="eye-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                            <LogIn size={20} />
                            <span>{loading ? 'Entering Terminal...' : 'Login Account'}</span>
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>New to OnxTrades? <Link to="/signup">Create Account</Link></p>
                        <div style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                            <Link to="/admin/login" style={{ fontSize: '10px', color: 'var(--color-text-dim)', opacity: 0.5 }}>Administrative Access</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
