// frontend/src/pages/Todos.jsx
import React, {useState, useEffect} from 'react';
import api, { setAuthToken } from '../api/api';
import { useNavigate } from 'react-router-dom';
import TodoItem from '../components/TodoItem';

export default function Todos(){
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(()=> {
    const token = localStorage.getItem('token');
    if(!token) return navigate('/login');
    setAuthToken(token);
    fetchAll();
    // eslint-disable-next-line
  }, []);

  async function fetchAll(){
    setLoading(true);
    try {
      const res = await api.get('/todos');
      setTodos(res.data);
    } catch (err) {
      if(err?.response?.status === 401) navigate('/login');
      else console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function addTodo(e){
    e.preventDefault();
    if(!text.trim()) return;
    setSaving(true);
    try {
      const res = await api.post('/todos', { text });
      setTodos([res.data, ...todos]);
      setText('');
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }

  async function toggleDone(id, current){
    try {
      setTodos(todos.map(t => t._id === id ? { ...t, done: !current } : t));
      await api.put(`/todos/${id}`, { done: !current });
    } catch (err) {
      console.error(err);
      fetchAll();
    }
  }

  async function deleteTodo(id){
    try {
      setTodos(todos.filter(t => t._id !== id));
      await api.delete(`/todos/${id}`);
    } catch (err) {
      console.error(err);
      fetchAll();
    }
  }

  async function updateTodo(id, patch){
    try {
      setTodos(todos.map(t => t._id === id ? { ...t, ...patch } : t));
      const res = await api.put(`/todos/${id}`, patch);
      setTodos(todos => todos.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error(err);
      fetchAll();
    }
  }

  function logout(){
    localStorage.removeItem('token');
    setAuthToken(null);
    navigate('/login');
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20}}>
        <div>
          <h2 style={{margin:0}}>Your Todos</h2>
          <p className="muted" style={{margin:0}}>Manage tasks — double click a todo to edit it inline.</p>
        </div>

        <div style={{display:'flex', gap:10}}>
          <button onClick={fetchAll} className="button" title="Refresh">Refresh</button>
          <button onClick={logout} className="button">Logout</button>
        </div>
      </div>

      <div className="card" style={{marginBottom:14}}>
        <form onSubmit={addTodo} className="add-row" aria-label="Add todo">
          <input className="input" value={text} onChange={e=>setText(e.target.value)} placeholder="Add a new task..." />
          <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Adding...' : 'Add'}</button>
        </form>
      </div>

      <div style={{display:'grid', gap:10}}>
        {loading ? <div className="muted">Loading...</div> : todos.length === 0 ? (
          <div className="card muted">No todos yet — add one above 🎉</div>
        ) : todos.map(t => (
          <div key={t._id} className="card todo-item">
            <TodoItem todo={t} onToggle={toggleDone} onDelete={deleteTodo} onUpdate={updateTodo} />
          </div>
        ))}
      </div>
    </div>
  );
}
