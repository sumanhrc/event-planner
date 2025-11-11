import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function Home(){
  const [events, setEvents] = useState([]);

  useEffect(()=>{
    axios.get('http://localhost:8080/api/events')
      .then(res=>setEvents(res.data))
      .catch(err=>console.error(err));
  },[]);

  return (
    <div style={{padding:20}}>
      <h2>Browse Events</h2>
      <div style={{display:'flex', gap:20, flexWrap:'wrap'}}>
        {events.map(e=> (
          <div key={e.id} style={{border:'1px solid #ddd', padding:10, width:220}}>
            <img src={e.imageUrl || 'https://via.placeholder.com/200'} alt={e.name} width="200" />
            <h3>{e.name}</h3>
            <p>{e.category}</p>
            <p>₹{e.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
