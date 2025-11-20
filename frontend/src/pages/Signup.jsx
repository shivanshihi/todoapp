// frontend/src/pages/Signup.jsx
import React, {useState} from 'react';
import api, { setAuthToken } from '../api/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [loading,setLoading]=useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', { email, password });
      localStorage.setItem('token', res.data.token);
      setAuthToken(res.data.token);
      navigate('/todos');
    } catch (err) {
      alert(err?.response?.data?.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{maxWidth:540, margin:'0 auto'}}>
      <div className="card">
        <h2 style={{margin:0, marginBottom:8}}>Create an account</h2>
        <p className="muted">Start managing tasks.</p>

        <form onSubmit={submit} style={{marginTop:16, display:'grid', gap:12}}>
          <div>
            <label className="small">Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>

          <div>
            <label className="small">Password</label>
            <input className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required />
          </div>

          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <button type="submit" className="button button-primary" disabled={loading}>{loading ? 'Creating...' : 'Sign up'}</button>
            <div className="muted">Already have an account? <Link to="/login">Login</Link></div>
          </div>
        </form>
      </div>
    </div>
  );
}
