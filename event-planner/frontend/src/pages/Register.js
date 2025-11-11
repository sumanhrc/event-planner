import React, {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

export default function Register(){
  const [username,setUsername] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/auth/register', { username, email, password });
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        alert('Registered!');
        navigate('/');
      }
    } catch (err) {
      alert('Registration failed');
    }
  }

  return (
    <div style={{display:'flex',justifyContent:'center'}}>
      <div className="form-card">
        <h3>Create account</h3>
        <form onSubmit={submit}>
          <div className="form-row"><input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} /></div>
          <div className="form-row"><input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
          <div className="form-row"><input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
          <div style={{display:'flex',gap:10}}>
            <button className="btn" type="submit">Register</button>
            <button type="button" className="btn secondary" onClick={()=>{setUsername('');setEmail('');setPassword('')}}>Clear</button>
          </div>
        </form>
      </div>
    </div>
  );
}
