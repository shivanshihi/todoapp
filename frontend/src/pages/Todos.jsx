import React, {useState, useEffect} from 'react';
import api, { setAuthToken } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Todos(){
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  useEffect(()=> {
    const token = localStorage.getItem('token');
    if(!token) return navigate('/login');
    setAuthToken(token);
    fetchAll();
    // eslint-disable-next-line
  }, []);

  async function fetchAll(){
    try {
      const res = await api.get('/todos');
      setTodos(res.data);
    } catch (err) {
      if(err?.response?.status === 401) navigate('/login');
      else console.error(err);
    }
  }

  async function addTodo(e){
    e.preventDefault();
    if(!text.trim()) return;
    try {
      const res = await api.post('/todos', { text });
      setTodos([res.data, ...todos]);
      setText('');
    } catch (err) { console.error(err); }
  }

  async function toggleDone(id, current){
    try {
      const res = await api.put(`/todos/${id}`, { done: !current });
      setTodos(todos.map(t => t._id === id ? res.data : t));
    } catch (err) { console.error(err); }
  }

  async function deleteTodo(id){
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (err) { console.error(err); }
  }

  function logout(){
    localStorage.removeItem('token');
    setAuthToken(null);
    navigate('/login');
  }

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h3>Your Todos</h3>
        <button onClick={logout}>Logout</button>
      </div>

      <form onSubmit={addTodo}>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="New todo" />
        <button type="submit">Add</button>
      </form>

      <ul style={{ listStyle:'none', padding:0 }}>
        {todos.map(t => (
          <li key={t._id} style={{ display:'flex', justifyContent:'space-between', padding:8, borderBottom:'1px solid #eee' }}>
            <div>
              <input type="checkbox" checked={t.done} onChange={()=>toggleDone(t._id, t.done)} />
              <span style={{ marginLeft:8, textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
            </div>
            <div>
              <button onClick={()=>deleteTodo(t._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
