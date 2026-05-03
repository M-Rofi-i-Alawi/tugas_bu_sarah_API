import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from '../api/axios'

export function useAuth() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const savedUser = localStorage.getItem('user')
        if (savedUser) {
            setUser(JSON.parse(savedUser))
        }
        setLoading(false)
    }, [])

    const login = async (email, password) => {
        const res = await axios.post('/login', { email, password })
        localStorage.setItem('token', res.data.data.token)
        localStorage.setItem('user', JSON.stringify(res.data.data.user))
        setUser(res.data.data.user)
        navigate('/dashboard')
    }

    const register = async (name, email, password, password_confirmation) => {
        const res = await axios.post('/register', { name, email, password, password_confirmation })
        localStorage.setItem('token', res.data.data.token)
        localStorage.setItem('user', JSON.stringify(res.data.data.user))
        setUser(res.data.data.user)
        navigate('/dashboard')
    }

    const logout = async () => {
        try {
            await axios.post('/logout')
        } catch {}
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        navigate('/login')
    }

    return { user, loading, login, register, logout }
}