import { useState } from 'react'

export default function PostCard({ post, onEdit, onDelete }) {
    const [deleting, setDeleting] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)

    const handleDelete = async () => {
        setDeleting(true)
        await onDelete(post.id)
        setDeleting(false)
        setShowConfirm(false)
    }

    return (
        <div style={styles.card}>
            <div style={styles.header}>
                <div>
                    <h3 style={styles.title}>{post.title}</h3>
                    <div style={styles.meta}>
                        <span>👤 {post.author}</span>
                        <span>🕐 {post.created_at}</span>
                        {post.updated_at !== post.created_at && (
                            <span style={styles.edited}>✏️ diedit</span>
                        )}
                    </div>
                </div>
            </div>

            <p style={styles.body}>{post.body}</p>

            {showConfirm ? (
                <div style={styles.confirmBox}>
                    <p style={styles.confirmText}>Yakin hapus post ini?</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            style={styles.confirmBtn}
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting ? '⏳ Menghapus...' : '✓ Ya, Hapus'}
                        </button>
                        <button
                            style={styles.cancelBtn}
                            onClick={() => setShowConfirm(false)}
                        >
                            ✕ Batal
                        </button>
                    </div>
                </div>
            ) : (
                <div style={styles.actions}>
                    <button style={styles.editBtn} onClick={() => onEdit(post)}>
                        ✏️ Edit
                    </button>
                    <button style={styles.deleteBtn} onClick={() => setShowConfirm(true)}>
                        🗑️ Hapus
                    </button>
                </div>
            )}
        </div>
    )
}

const styles = {
    card: {
        backgroundColor: 'white',
        padding: '1.5rem',
        borderRadius: '14px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        marginBottom: '1rem',
        borderLeft: '4px solid #667eea',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '0.8rem',
    },
    title: {
        margin: '0 0 0.4rem',
        color: '#1a1a2e',
        fontSize: '18px',
        fontWeight: '600',
    },
    meta: {
        display: 'flex',
        gap: '12px',
        fontSize: '12px',
        color: '#888',
    },
    edited: {
        color: '#f59e0b',
        fontStyle: 'italic',
    },
    body: {
        color: '#555',
        lineHeight: '1.7',
        marginBottom: '1rem',
    },
    actions: {
        display: 'flex',
        gap: '8px',
    },
    editBtn: {
        padding: '6px 16px',
        backgroundColor: '#fbbf24',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '500',
    },
    deleteBtn: {
        padding: '6px 16px',
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '500',
    },
    confirmBox: {
        backgroundColor: '#fef2f2',
        padding: '12px',
        borderRadius: '8px',
        border: '1px solid #fecaca',
    },
    confirmText: {
        color: '#ef4444',
        fontWeight: '600',
        marginBottom: '8px',
        fontSize: '14px',
    },
    confirmBtn: {
        padding: '6px 16px',
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '500',
    },
    cancelBtn: {
        padding: '6px 16px',
        backgroundColor: '#e5e7eb',
        color: '#374151',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
    },
}