import React from 'react';
import Nav from '../components/Nav';
import '../assets/css/home.css';

export default function Home(){
  return (
    <div className="home-page">
      <Nav />
      <div className="page-content">
        <div className="header-content" style={{
          backgroundImage: `url('/uploads/'), url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 400\"><rect width=\"100%\" height=\"100%\" fill=\"%23e6e6e6\"/><text x=\"50%\" y=\"50%\" fill=\"%23666\" font-size=\"28\" text-anchor=\"middle\" dominant-baseline=\"middle\">Header placeholder — put header.jpg in public/uploads</text></svg>')} )`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover'
        }}>
        <h3>Welcome</h3>
        <h1>Chris Brew, Where Every Sip <br/> Feels Like Home</h1>
        <h6>brewed with love and care</h6>
        <a href="/shop"><button>Order Now</button></a>
        </div>
      </div>
      <header></header>
    </div>
  );
}
