import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function VerifyOtp(){
  const [form, setForm] = useState({ email:'', otp:'' });
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try{ const res = await api.post('/auth/verify-otp', form); localStorage.setItem('resetToken', res.data.resetToken); nav('/reset'); }catch(err){ alert(err.response?.data?.message || err.message); } }
  return (
    <div className="card mt-16">
      <h2 className="text-2xl mb-4">Verify OTP</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-3 rounded-lg bg-white/5" placeholder="Your email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input className="w-full p-3 rounded-lg bg-white/5" placeholder="OTP" value={form.otp} onChange={e=>setForm({...form, otp:e.target.value})} />
        <button className="btn bg-indigo-500">Verify</button>
      </form>
    </div>
  );
}