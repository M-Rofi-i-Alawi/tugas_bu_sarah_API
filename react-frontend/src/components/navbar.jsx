import { useNavigate } from 'react-router-dom'
import axios from '../api/axios'

export default function Navbar({ user }) {
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            await axios.post('/logout')
        } catch {}
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    return (
        <nav style={styles.nav}>
            <div style={styles.brand}>
                <span style={styles.brandIcon}>📝</span>
                <span style={styles.brandText}>PostApp</span>
            </div>
            <div style={styles.right}>
                {user && (
                    <span style={styles.greeting}>
                        Halo, <strong>{user.name}</strong>
                    </span>
                )}
                <button onClick={handleLogout} style={styles.logoutBtn}>
                    Logout
                </button>
            </div>
        </nav>
    )
}

const styles = {
    nav: {
        backgroundColor: 'white',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
    },
    brand: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    brandIcon: { fontSize: '24px' },
    brandText: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#4f46e5',
    },
    right: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    greeting: {
        color: '#555',
        fontSize: '14px',
    },
    logoutBtn: {
        padding: '8px 20px',
        background: 'linear-gradient(135deg, #f093fb, #f5576c)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '14px',
    },
}