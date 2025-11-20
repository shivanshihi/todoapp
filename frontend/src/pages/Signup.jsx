import React, {useState} from 'react';
import api, { setAuthToken } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/signup', { email, password });
      localStorage.setItem('token', res.data.token);
      setAuthToken(res.data.token);
      navigate('/todos');
    } catch (err) { alert(err?.response?.data?.message || 'Error'); }
  };

  return (
    <form onSubmit={submit}>
      <h3>Sign up</h3>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required />
      <br />
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required />
      <br />
      <button type="submit">Sign up</button>
    </form>
  );
}
