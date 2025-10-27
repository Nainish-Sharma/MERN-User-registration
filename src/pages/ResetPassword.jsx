import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function ResetPassword(){
  const [newPassword, setNewPassword] = useState('');
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try{ const resetToken = localStorage.getItem('resetToken'); await api.post('/auth/reset-password', { resetToken, newPassword }); alert('Password updated'); nav('/'); }catch(err){ alert(err.response?.data?.message || err.message); } }
  return (
    <div className="card mt-16">
      <h2 className="text-2xl mb-4">Reset password</h2>
      <form onSubmit={submit} className="space-y-3">
        <input type="password" className="w-full p-3 rounded-lg bg-white/5" placeholder="New password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} />
        <button className="btn bg-indigo-500">Reset</button>
      </form>
    </div>
  );
}