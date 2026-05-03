import { useState } from 'react'

export default function SearchBar({ onSearch, loading }) {
    const [query, setQuery] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        onSearch(query)
    }

    const handleClear = () => {
        setQuery('')
        onSearch('')
    }

    return (
        <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputWrapper}>
                <span style={styles.icon}>🔍</span>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Cari post berdasarkan judul atau isi..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                    <button
                        type="button"
                        onClick={handleClear}
                        style={styles.clearBtn}
                    >
                        ✕
                    </button>
                )}
            </div>
            <button
                type="submit"
                style={styles.searchBtn}
                disabled={loading}
            >
                {loading ? '⏳' : 'Cari'}
            </button>
        </form>
    )
}

const styles = {
    form: {
        display: 'flex',
        gap: '10px',
        marginBottom: '1.5rem',
    },
    inputWrapper: {
        flex: 1,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    icon: {
        position: 'absolute',
        left: '12px',
        fontSize: '16px',
    },
    input: {
        width: '100%',
        padding: '12px 40px 12px 40px',
        border: '2px solid #e8e8e8',
        borderRadius: '10px',
        fontSize: '15px',
        backgroundColor: 'white',
        outline: 'none',
        boxSizing: 'border-box',
    },
    clearBtn: {
        position: 'absolute',
        right: '12px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#888',
        fontSize: '14px',
    },
    searchBtn: {
        padding: '12px 24px',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '15px',
    },
}