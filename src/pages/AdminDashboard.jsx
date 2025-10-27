import { useEffect, useState } from 'react';
import api from '../api';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

export default function AdminDashboard(){
  const [stats, setStats] = useState(null);
  useEffect(()=>{ api.get('/auth/admin/stats').then(r=>setStats(r.data)).catch(e=>{ alert('Unauthorized or error'); }); }, []);
  if(!stats) return <div className="card mt-16">Loading...</div>;
  const data = { labels:['Changed','Not changed'], datasets:[{ data:[stats.changed, stats.total - stats.changed] }] };
  return (
    <div className="card mt-16">
      <h2 className="text-2xl mb-4">Admin Dashboard</h2>
      <p>Total users: {stats.total}</p>
      <p>Changed passwords: {stats.changed}</p>
      <div className="mt-4 max-w-md"><Pie data={data} /></div>
    </div>
  );
}