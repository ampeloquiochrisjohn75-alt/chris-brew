import React from 'react';
import { Link } from 'react-router-dom';

export default function Nav({ cartCount=0 }){
  return (
    <nav className="site-nav">
      <ul>
        <li className="logo"><Link to="/">Chris Brew</Link></li>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">CoffeeShop</Link></li>
        <li><Link to="/pastries">Pastries</Link></li>
        <li><Link to="/feedback">Feedback</Link></li>
        <li><Link to="/assets-test">Assets</Link></li>
      </ul>
      <ul>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/cart">Cart ({cartCount})</Link></li>
      </ul>
    </nav>
  );
}
