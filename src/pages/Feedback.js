import React, { useState } from 'react';
import Nav from '../components/Nav';
import api from '../api';
import '../assets/css/feedback.css';

export default function Feedback(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function onSubmit(e){
    e.preventDefault();
    const res = await api.submitFeedback({ name, email, message });
    if(res && res.success){ alert('Thanks for your feedback'); window.location.href = '/'; }
    else alert(res.error || 'Failed to submit');
  }

  return (
    <div>
      <Nav />
  <div className="page-content" style={{ backgroundImage: `url('/uploads/'), url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 400\"><rect width=\"100%\" height=\"100%\" fill=\"%23fafafa\"/></svg>')} )`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
  <main className="container" style={{ marginTop: 20 }}>
        <p className="back-link"><a href="/">&larr; Back to Home</a></p>
        <h1>Send us your feedback</h1>
        <p className="lead">We appreciate your thoughts — tell us what you liked or how we can improve.</p>
        <form id="feedbackForm" onSubmit={onSubmit}>
          <div className="row"><label>Name</label><input id="name" name="name" type="text" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} /><small className="error" data-for="name"></small></div>
          <div className="row"><label>Email</label><input id="email" name="email" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} /><small className="error" data-for="email"></small></div>
          <div className="row"><label>Message</label><textarea id="message" name="message" rows="6" placeholder="Your message" value={message} onChange={e=>setMessage(e.target.value)}></textarea><small className="error" data-for="message"></small></div>
          <div className="actions"><button type="submit">Send</button><button type="button" className="secondary" onClick={()=>{ setName(''); setEmail(''); setMessage(''); }}>Clear</button></div>
        </form>
        <div id="success" className="hidden">Thanks for your feedback</div>
      </main>
      </div>
    </div>
  );
}
