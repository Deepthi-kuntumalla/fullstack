// src/pages/ProfilePage.jsx
import React, { useContext, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import API from '../api/axios';

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await API.put('/auth/profile', { name, email, password });
      alert('Saved');
    } catch (err) {
      alert(err?.response?.data?.message || 'Save failed');
    }
  };

  return (
    <div>
      <h2>Profile</h2>
      <form onSubmit={handleSave}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
