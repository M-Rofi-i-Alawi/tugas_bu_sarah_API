import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from '../api/axios'
import Navbar from '../components/Navbar'
import PostForm from '../components/PostForm'
import PostCard from '../components/PostCard'
import SearchBar from '../components/SearchBar'
import Pagination from '../components/Pagination'

export default function Dashboard() {
    const [posts, setPosts] = useState([])
    const [meta, setMeta] = useState(null)
    const [editData, setEditData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [fetchLoading, setFetchLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [toast, setToast] = useState(null)
    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const savedUser = localStorage.getItem('user')
        if (savedUser) setUser(JSON.parse(savedUser))
    }, [])

    useEffect(() => {
        fetchPosts()
    }, [page, search])

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
        setTimeout(() => setToast(null), 3000)
    }

    const fetchPosts = async () => {
        setFetchLoading(true)
        try {
            const res = await axios.get('/posts', {
                params: { page, search }
            })
            setPosts(res.data.data)
            setMeta(res.data.meta)
        } catch {
            navigate('/login')
        } finally {
            setFetchLoading(false)
        }
    }

    const handleSubmit = async (form) => {
        setLoading(true)
        try {
            if (editData) {
                await axios.put(`/posts/${editData.id}`, form)
                showToast('Post berhasil diupdate! ✅')
                setEditData(null)
            } else {
                await axios.post('/posts', form)
                showToast('Post berhasil dibuat! ✅')
            }
            fetchPosts()
        } catch (err) {
            showToast(err.response?.data?.message || 'Gagal menyimpan post', 'error')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/posts/${id}`)
            showToast('Post berhasil dihapus! 🗑️')
            fetchPosts()
        } catch {
            showToast('Gagal menghapus post', 'error')
        }
    }

    const handleSearch = (query) => {
        setSearch(query)
        setPage(1)
    }

    return (
        <div style={styles.wrapper}>
            <Navbar user={user} />

            {toast && (
                <div style={{
                    ...styles.toast,
                    backgroundColor: toast.type === 'error' ? '#ef4444' : '#10b981'
                }}>
                    {toast.message}
                </div>
            )}

            <div style={styles.container}>
                <PostForm
                    onSubmit={handleSubmit}
                    editData={editData}
                    onCancel={() => setEditData(null)}
                    loading={loading}
                />

                <SearchBar onSearch={handleSearch} loading={fetchLoading} />

                {fetchLoading ? (
                    <div style={styles.loadingBox}>
                        <p style={styles.loadingText}>⏳ Memuat post...</p>
                    </div>
                ) : posts.length === 0 ? (
                    <div style={styles.emptyBox}>
                        <p style={styles.emptyIcon}>📭</p>
                        <p style={styles.emptyText}>
                            {search ? `Tidak ada post dengan kata "${search}"` : 'Belum ada post. Buat yang pertama!'}
                        </p>
                    </div>
                ) : (
                    posts.map(post => (
                        <PostCard
                            key={post.id}
                            post={post}
                            onEdit={setEditData}
                            onDelete={handleDelete}
                        />
                    ))
                )}

                <Pagination meta={meta} onPageChange={setPage} />
            </div>
        </div>
    )
}

const styles = {
    wrapper: { minHeight: '100vh', backgroundColor: '#f0f2f5' },
    container: { maxWidth: '750px', margin: '0 auto', padding: '2rem 1rem' },
    toast: {
        position: 'fixed',
        top: '80px',
        right: '20px',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '10px',
        fontWeight: '600',
        zIndex: 999,
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        animation: 'slideIn 0.3s ease',
    },
    loadingBox: {
        textAlign: 'center',
        padding: '3rem',
        backgroundColor: 'white',
        borderRadius: '14px',
    },
    loadingText: { color: '#888', fontSize: '16px' },
    emptyBox: {
        textAlign: 'center',
        padding: '3rem',
        backgroundColor: 'white',
        borderRadius: '14px',
    },
    emptyIcon: { fontSize: '48px', marginBottom: '1rem' },
    emptyText: { color: '#888', fontSize: '16px' },
}