import React, { useState, useEffect } from 'react';
import Nav from '../components/Nav';
import '../assets/css/shop.css';
import api from '../api';

const SAMPLE = [
  { id:1, name:'Americano', price:3.5, image:'/uploads/coffee1.jpg' },
  { id:2, name:'Latte', price:4.0, image:'/uploads/coffee2.jpg' },
  { id:3, name:'Espresso', price:2.5, image:'/uploads/coffee3.jpg' }
];

export default function Shop(){
  const [items] = useState(SAMPLE);
  const [cart, setCart] = useState([]);

  useEffect(()=>{ const stored = localStorage.getItem('kofi_cart'); if(stored) setCart(JSON.parse(stored)); },[]);
  useEffect(()=> localStorage.setItem('kofi_cart', JSON.stringify(cart)), [cart]);

  function addToCart(p){
    setCart(prev => {
      const found = prev.find(i=>i.id===p.id);
      if(found) return prev.map(i=> i.id===p.id ? { ...i, quantity: i.quantity+1 } : i);
      return [...prev, { ...p, quantity:1 }];
    });
  }

  function removeOne(id){ setCart(prev => prev.map(i=> i.id===id? {...i, quantity: Math.max(0,i.quantity-1)} : i).filter(i=>i.quantity>0)); }
  function clearCart(){ setCart([]); }

  async function checkout(){
    const order = { items: cart.map(i=> ({ product_name: i.name, price: i.price, quantity: i.quantity, image: i.image })), total: cart.reduce((s,i)=> s + i.price*i.quantity, 0) };
    const res = await api.saveOrder(order);
    if(res && res.success){ alert('Order placed: '+res.order_id); clearCart(); }
    else alert(res.error || 'Checkout failed');
  }

  return (
    <div>
      <Nav cartCount={cart.reduce((s,i)=>s+i.quantity,0)} />
      <div className="page-content" style={{
        backgroundImage: `url('/uploads/'), url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 800\"><rect width=\"100%\" height=\"100%\" fill=\"%23f4f0ea\"/><text x=\"50%\" y=\"50%\" fill=\"%23999\" font-size=\"28\" text-anchor=\"middle\" dominant-baseline=\"middle\">Menu background placeholder — put menubg.jpg in public/uploads</text></svg>')} )`,
        backgroundRepeat: 'no-repeat', backgroundSize: 'cover'
      }}>
  <div className="menu-h1"><h1>Menu</h1></div>
      <div className="menu-container">
        {items.map(p=> (
          <div className="card" key={p.id} data-name={p.name} data-price={p.price}>
            <div className="card-image"><img src="/uploads/iced.jpg" alt={p.name} /></div>
            <div className="coffee-title"><h2>{p.name}</h2><h3>${p.price.toFixed(2)}</h3></div>
            <div className="card-body"><p>Delicious {p.name}.</p>
              <button className="add-to-cart" onClick={()=>addToCart(p)}>Add to cart</button>
            </div>
          </div>
        ))}
  </div>
  </div>

      <div style={{ position:'fixed', right: 20, top: 120, background:'#fff', padding:16, borderRadius:8, boxShadow:'0 6px 18px rgba(0,0,0,0.12)' }}>
        <h3>Cart</h3>
        {cart.length===0 && <p>Cart is empty</p>}
        {cart.map(i=> (
          <div key={i.id} style={{ display:'flex', gap:8, alignItems:'center', marginBottom:6 }}>
            <img src={i.image} style={{ width:48, height:48, objectFit:'cover', borderRadius:6 }} />
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:600 }}>{i.name}</div>
              <div style={{ fontSize:12 }}>${i.price} x {i.quantity}</div>
            </div>
            <div>
              <button onClick={()=>removeOne(i.id)}>-</button>
            </div>
          </div>
        ))}
        {cart.length>0 && <>
          <div style={{ fontWeight:700 }}>Total: ${cart.reduce((s,i)=>s+i.price*i.quantity,0).toFixed(2)}</div>
          <div style={{ display:'flex', gap:8, marginTop:8 }}>
            <button onClick={checkout}>Checkout</button>
            <button onClick={clearCart} className="clear-cart">Clear</button>
          </div>
        </>}
      </div>
    </div>
  );
}
