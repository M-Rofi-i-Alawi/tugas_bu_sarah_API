import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from '../api/axios'

export default function Register() {
    const [form, setForm] = useState({
        name: '', email: '', password: '', password_confirmation: ''
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setErrors({})
        try {
            const res = await axios.post('/register', form)
            localStorage.setItem('token', res.data.data.token)
            localStorage.setItem('user', JSON.stringify(res.data.data.user))
            navigate('/dashboard')
        } catch (err) {
            if (err.response?.data?.errors) {
                setErrors(err.response.data.errors)
            } else {
                setErrors({ general: err.response?.data?.message || 'Register gagal' })
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.logoBox}>
                    <span style={styles.logo}>📝</span>
                </div>
                <h2 style={styles.title}>Buat Akun Baru</h2>
                <p style={styles.subtitle}>Daftar dan mulai posting!</p>

                {errors.general && (
                    <div style={styles.errorBox}>{errors.general}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label style={styles.label}>Nama</label>
                        <input
                            style={styles.input}
                            type="text"
                            placeholder="Nama lengkap kamu"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        {errors.name && <p style={styles.fieldError}>{errors.name[0]}</p>}
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Email</label>
                        <input
                            style={styles.input}
                            type="email"
                            placeholder="contoh@email.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                        {errors.email && <p style={styles.fieldError}>{errors.email[0]}</p>}
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Password</label>
                        <input
                            style={styles.input}
                            type="password"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                        {errors.password && <p style={styles.fieldError}>{errors.password[0]}</p>}
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Konfirmasi Password</label>
                        <input
                            style={styles.input}
                            type="password"
                            placeholder="••••••••"
                            value={form.password_confirmation}
                            onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
                        />
                    </div>

                    <button
                        style={{
                            ...styles.button,
                            opacity: loading ? 0.7 : 1,
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? '⏳ Mendaftar...' : '🚀 Daftar Sekarang'}
                    </button>
                </form>

                <p style={styles.link}>
                    Sudah punya akun? <Link to="/login" style={{ color: '#667eea', fontWeight: '600' }}>Masuk di sini</Link>
                </p>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex', justifyContent: 'center',
        alignItems: 'center', minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    card: {
        backgroundColor: 'white', padding: '2.5rem',
        borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        width: '100%', maxWidth: '420px',
    },
    logoBox: { textAlign: 'center', marginBottom: '1rem' },
    logo: { fontSize: '48px' },
    title: {
        textAlign: 'center', color: '#1a1a2e',
        fontSize: '26px', fontWeight: '700', marginBottom: '4px',
    },
    subtitle: {
        textAlign: 'center', color: '#888',
        fontSize: '14px', marginBottom: '1.8rem',
    },
    errorBox: {
        backgroundColor: '#fef2f2', border: '1px solid #fecaca',
        color: '#ef4444', padding: '12px', borderRadius: '10px',
        marginBottom: '1rem', fontSize: '14px', textAlign: 'center',
    },
    field: { marginBottom: '1rem' },
    label: {
        display: 'block', fontSize: '13px',
        fontWeight: '600', color: '#555', marginBottom: '6px',
    },
    input: {
        width: '100%', padding: '12px 16px',
        border: '2px solid #e8e8e8', borderRadius: '10px',
        fontSize: '15px', backgroundColor: '#fafafa',
        outline: 'none', boxSizing: 'border-box',
    },
    fieldError: { color: '#ef4444', fontSize: '12px', marginTop: '4px' },
    button: {
        width: '100%', padding: '13px',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white', border: 'none', borderRadius: '10px',
        fontSize: '16px', fontWeight: '600', marginTop: '0.5rem',
    },
    link: {
        textAlign: 'center', marginTop: '1.5rem',
        color: '#888', fontSize: '14px',
    },
}