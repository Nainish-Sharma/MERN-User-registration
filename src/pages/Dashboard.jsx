import { useEffect, useState } from 'react';
import api from '../api';
export default function Dashboard(){
  const [user, setUser] = useState(null);
  useEffect(()=>{ api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>{}); }, []);
  if(!user) return <div className="card mt-16">Loading...</div>;
  return (
    <div className="card mt-16">
      <h2 className="text-2xl mb-4">Dashboard</h2>
      <p>Welcome, <strong>{user.username}</strong></p>
      <p className="text-sm text-slate-300 mt-2">Email: {user.email}</p>
    </div>
  );
}