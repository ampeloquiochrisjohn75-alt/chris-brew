import React, { useState } from 'react';
import Nav from '../components/Nav';
import api from '../api';
import '../assets/css/signin.css';

export default function Signin(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  async function onSubmit(e){
    e.preventDefault();
    const res = await api.register(email, password, name);
    if(res && res.success){ alert('Registered'); window.location.href = '/login'; }
    else alert(res.error || 'Register failed');
  }

  return (
    <div>
      <Nav />
      <div className="page-content">
      <div className="signin-container" style={{
        backgroundImage: `url('/uploads/'), url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 400\"><rect width=\"100%\" height=\"100%\" fill=\"%23ddd\"/><text x=\"50%\" y=\"50%\" fill=\"%23666\" font-size=\"20\" text-anchor=\"middle\" dominant-baseline=\"middle\">Signin background placeholder</text></svg>')} )`,
        backgroundRepeat: 'no-repeat', backgroundSize: 'cover'
      }}>
        <div className="signin-body">
          <form className="signin-form" id="signinForm" onSubmit={onSubmit}>
            <h1>Register</h1>
            name:<input type="text" name="name" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
            email:<input type="email" name="email" id="username" placeholder="enter email" required value={email} onChange={e=>setEmail(e.target.value)} />
            password:<input type="password" id="password" name="password" placeholder="enter password" required value={password} onChange={e=>setPassword(e.target.value)} />
            <input className="signin-button" type="submit" value="signin" />
            <button className="login-link-bt"><a href="/login">Login</a></button>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}
