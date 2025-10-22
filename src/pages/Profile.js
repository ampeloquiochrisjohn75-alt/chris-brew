import React from 'react';
import Nav from '../components/Nav';
import '../assets/css/profile.css';

export default function Profile(){
  return (
    <div>
      <Nav />
      <div className="page-content" style={{ backgroundImage: `url('/uploads/'), url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 400\"><rect width=\"100%\" height=\"100%\" fill=\"%23f5f5f5\"/></svg>')} )`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
        <div style={{ padding: 20 }}>
          <h2>Your Profile</h2>
          <h3>WELCOME</h3>
        </div>
      </div>
    </div>
  );
}
