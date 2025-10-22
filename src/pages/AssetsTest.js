import React, { useState } from 'react';
import Nav from '../components/Nav';
import '../assets/css/global.css';

function TestImage({ src, label }){
  const [status, setStatus] = useState('pending');
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontWeight:700 }}>{label}</div>
      <div>
        <img src={src} alt={label} style={{ maxWidth:300, display:'block', marginTop:8 }} onLoad={()=>setStatus('ok')} onError={()=>setStatus('error')} />
        <div>Status: {status}</div>
        <div style={{ fontSize:12, color:'#666' }}>URL: {src}</div>
      </div>
    </div>
  );
}

export default function AssetsTest(){
  return (
    <div>
      <Nav />
      <div className="page-content" style={{ padding:20 }}>
        <h2>Asset test</h2>
        <p>This page will try to load the images from <code>/uploads/</code>. If any report "error" check the README and DevTools network tab.</p>
        <TestImage src={'/uploads/header.jpg'} label={'Header'} />
        <TestImage src={'/uploads/menubg.jpg'} label={'Menu background'} />
        <TestImage src={'/uploads/coffee1.jpg'} label={'Coffee 1'} />
      </div>
    </div>
  );
}
