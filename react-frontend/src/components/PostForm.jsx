import { useState, useEffect } from 'react'

export default function PostForm({ onSubmit, editData, onCancel, loading }) {
    const [form, setForm] = useState({ title: '', body: '' })
    const [errors, setErrors] = useState({})

    useEffect(() => {
        if (editData) {
            setForm({ title: editData.title, body: editData.body })
        } else {
            setForm({ title: '', body: '' })
        }
    }, [editData])

    const handleSubmit = async (e) => {
        e.preventDefault()
        const newErrors = {}
        if (!form.title || form.title.length < 3) {
            newErrors.title = 'Judul minimal 3 karakter'
        }
        if (!form.body || form.body.length < 10) {
            newErrors.body = 'Isi post minimal 10 karakter'
        }
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }
        setErrors({})
        await onSubmit(form)
        if (!editData) setForm({ title: '', body: '' })
    }

    return (
        <div style={styles.card}>
            <h3 style={styles.title}>
                {editData ? '✏️ Edit Post' : '➕ Tambah Post Baru'}
            </h3>
            <form onSubmit={handleSubmit}>
                <div style={styles.field}>
                    <label style={styles.label}>Judul</label>
                    <input
                        style={{
                            ...styles.input,
                            borderColor: errors.title ? '#ef4444' : '#e8e8e8'
                        }}
                        type="text"
                        placeholder="Masukkan judul post..."
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                    {errors.title && <p style={styles.error}>{errors.title}</p>}
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>Isi Post</label>
                    <textarea
                        style={{
                            ...styles.input,
                            height: '120px',
                            resize: 'vertical',
                            borderColor: errors.body ? '#ef4444' : '#e8e8e8'
                        }}
                        placeholder="Tulis isi post di sini..."
                        value={form.body}
                        onChange={(e) => setForm({ ...form, body: e.target.value })}
                    />
                    {errors.body && <p style={styles.error}>{errors.body}</p>}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        style={{
                            ...styles.button,
                            opacity: loading ? 0.7 : 1,
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? '⏳ Menyimpan...' : editData ? '💾 Update' : '➕ Simpan'}
                    </button>
                    {editData && (
                        <button
                            style={styles.cancelBtn}
                            type="button"
                            onClick={onCancel}
                        >
                            ✕ Batal
                        </button>
                    )}
                </div>
            </form>
        </div>
    )
}

const styles = {
    card: {
        backgroundColor: 'white',
        padding: '1.8rem',
        borderRadius: '14px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        marginBottom: '1.5rem',
    },
    title: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#1a1a2e',
        marginBottom: '1.2rem',
    },
    field: { marginBottom: '1rem' },
    label: {
        display: 'block',
        fontSize: '13px',
        fontWeight: '600',
        color: '#555',
        marginBottom: '6px',
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        border: '2px solid #e8e8e8',
        borderRadius: '10px',
        fontSize: '15px',
        backgroundColor: '#fafafa',
        display: 'block',
        outline: 'none',
        boxSizing: 'border-box',
        fontFamily: 'inherit',
    },
    button: {
        padding: '10px 24px',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    cancelBtn: {
        padding: '10px 24px',
        backgroundColor: '#e5e7eb',
        color: '#374151',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        cursor: 'pointer',
    },
    error: {
        color: '#ef4444',
        fontSize: '12px',
        marginTop: '4px',
    },
}