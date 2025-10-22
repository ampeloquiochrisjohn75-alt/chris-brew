import React, { useState } from 'react';
import Nav from '../components/Nav';
import api from '../api';
import '../assets/css/login.css';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e){
    e.preventDefault();
    setLoading(true);
    const res = await api.login(email, password);
    setLoading(false);
    if (res && res.success) { alert('Logged in as '+res.name); window.location.href = '/profile'; }
    else alert(res.error || 'Login failed');
  }

  return (
    <div>
      <Nav />
      <div className="page-content">
      <div className="login-container" style={{
        backgroundImage: `url('/uploads/'), url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 400\"><rect width=\"100%\" height=\"100%\" fill=\"%23ddd\"/><text x=\"50%\" y=\"50%\" fill=\"%23666\" font-size=\"20\" text-anchor=\"middle\" dominant-baseline=\"middle\">Login background placeholder</text></svg>')} )`,
        backgroundRepeat: 'no-repeat', backgroundSize: 'cover'
      }}>
        <div className="login-body">
          <form className="login-form" id="loginForm" onSubmit={onSubmit}>
            <h1>Login</h1>
            email:<input type="email" name="email" id="username" placeholder="enter email" required value={email} onChange={e=>setEmail(e.target.value)} />
            password:<input type="password" name="password" id="password" placeholder="enter password" required value={password} onChange={e=>setPassword(e.target.value)} />
            <input className="login-button" type="submit" value={loading? 'Please wait...' : 'Login'} />
            <button className="signin-link-bt"><a href="/signin">signin</a></button>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}
