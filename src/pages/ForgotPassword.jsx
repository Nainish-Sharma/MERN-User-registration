import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function ForgotPassword(){
  const [email, setEmail] = useState('');
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try{ await api.post('/auth/forgot-password', { email }); alert('OTP sent to email'); nav('/verify'); }catch(err){ alert(err.response?.data?.message || err.message); } }
  return (
    <div className="card mt-16">
      <h2 className="text-2xl mb-4">Forgot password</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-3 rounded-lg bg-white/5" placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button className="btn bg-indigo-500">Send OTP</button>
      </form>
    </div>
  );
}