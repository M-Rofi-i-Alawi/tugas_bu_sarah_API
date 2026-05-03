export default function Pagination({ meta, onPageChange }) {
    if (!meta || meta.last_page <= 1) return null

    const pages = Array.from({ length: meta.last_page }, (_, i) => i + 1)

    return (
        <div style={styles.container}>
            <button
                style={{
                    ...styles.btn,
                    opacity: meta.current_page === 1 ? 0.4 : 1,
                    cursor: meta.current_page === 1 ? 'not-allowed' : 'pointer',
                }}
                onClick={() => onPageChange(meta.current_page - 1)}
                disabled={meta.current_page === 1}
            >
                ← Prev
            </button>

            {pages.map(page => (
                <button
                    key={page}
                    style={{
                        ...styles.btn,
                        background: page === meta.current_page
                            ? 'linear-gradient(135deg, #667eea, #764ba2)'
                            : 'white',
                        color: page === meta.current_page ? 'white' : '#555',
                        fontWeight: page === meta.current_page ? '600' : '400',
                    }}
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </button>
            ))}

            <button
                style={{
                    ...styles.btn,
                    opacity: meta.current_page === meta.last_page ? 0.4 : 1,
                    cursor: meta.current_page === meta.last_page ? 'not-allowed' : 'pointer',
                }}
                onClick={() => onPageChange(meta.current_page + 1)}
                disabled={meta.current_page === meta.last_page}
            >
                Next →
            </button>

            <span style={styles.info}>
                Halaman {meta.current_page} dari {meta.last_page} ({meta.total} post)
            </span>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        justifyContent: 'center',
        marginTop: '1.5rem',
        flexWrap: 'wrap',
    },
    btn: {
        padding: '8px 14px',
        border: '2px solid #e8e8e8',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        backgroundColor: 'white',
        color: '#555',
    },
    info: {
        fontSize: '13px',
        color: '#888',
        marginLeft: '8px',
    },
}