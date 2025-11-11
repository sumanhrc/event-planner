import React from 'react';

export default function Cart(){
  return (
    <div style={{display:'flex',justifyContent:'center'}}>
      <div style={{maxWidth:700}}>
        <div className="form-card">
          <h3>Your Cart</h3>
          <p className="muted">Cart functionality placeholder — add items and integrate payment flow.</p>
          <div style={{display:'flex',gap:10,marginTop:12}}>
            <button className="btn secondary">Continue shopping</button>
            <button className="btn">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
