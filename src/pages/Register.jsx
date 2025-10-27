import { useState } from 'react';
import api from '../api';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({ username:'', email:'', password:'' });
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try{ await api.post('/auth/register', form); nav('/'); }catch(err){ alert(err.response?.data?.message || err.message); } }
  return (
    <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="card mt-10">
      <h2 className="text-2xl mb-4">Create account</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-3 rounded-lg bg-white/5" placeholder="Username" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} />
        <input className="w-full p-3 rounded-lg bg-white/5" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input type="password" className="w-full p-3 rounded-lg bg-white/5" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <button className="btn bg-indigo-500">Register</button>
      </form>
      <p className="mt-3 text-sm">Already have account? <a className="text-indigo-300" href="/">Login</a></p>
    </motion.div>
  );
}