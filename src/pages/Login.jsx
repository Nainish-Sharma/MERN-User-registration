import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try{ const res = await api.post('/auth/login', form); if(res.data.user.isAdmin) nav('/admin'); else nav('/dashboard'); }catch(err){ alert(err.response?.data?.message || err.message); } }
  return (
    <motion.div initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} className="card mt-16">
      <h2 className="text-2xl mb-4">Welcome back</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-3 rounded-lg bg-white/5" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input type="password" className="w-full p-3 rounded-lg bg-white/5" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <div className="flex justify-between items-center">
          <button className="btn bg-indigo-500">Login</button>
          <a className="text-sm text-indigo-300" href="/forgot">Forgot?</a>
        </div>
      </form>
      <p className="mt-3 text-sm">New? <a className="text-indigo-300" href="/register">Create account</a></p>
    </motion.div>
  );
}