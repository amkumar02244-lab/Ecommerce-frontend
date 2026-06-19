import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/users/').then(res => setUsers(res.data))
  }, [])

  const blockUser = async (userId) => {
    try {
      await api.put(`/users/${userId}/block`)
      setMessage('User blocked!')
      setUsers(users.map(u => u.id === userId ? { ...u, is_active: false } : u))
      setTimeout(() => setMessage(''), 2000)
    } catch (err) {
      setMessage('Failed to block user')
    }
  }

  const deleteUser = async (userId) => {
    if (!confirm('Delete this user?')) return
    try {
      await api.delete(`/users/${userId}`)
      setUsers(users.filter(u => u.id !== userId))
      setMessage('User deleted!')
      setTimeout(() => setMessage(''), 2000)
    } catch (err) {
      setMessage('Failed to delete')
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Manage Users</h1>
      {message && <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded text-sm">{message}</div>}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left p-3 text-gray-600">Name</th>
              <th className="text-left p-3 text-gray-600">Email</th>
              <th className="text-left p-3 text-gray-600">Role</th>
              <th className="text-left p-3 text-gray-600">Status</th>
              <th className="text-left p-3 text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3">{user.first_name} {user.last_name}</td>
                <td className="p-3 text-gray-500">{user.email}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {user.is_active ? 'Active' : 'Blocked'}
                  </span>
                </td>
                <td className="p-3 flex gap-2">
                  <button onClick={() => blockUser(user.id)} className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded hover:bg-yellow-200">Block</button>
                  <button onClick={() => deleteUser(user.id)} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}