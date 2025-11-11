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
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
        <h2 style={{margin:0}}>Browse Events</h2>
        <div style={{color:'#6b7280'}}>Showing {events.length} results</div>
      </div>

      <div className="events-grid">
        {events.map(e=> (
          <div key={e.id} className="event-card">
            <img src={e.imageUrl || 'https://via.placeholder.com/400x200'} alt={e.name} />
            <div className="body">
              <h3>{e.name}</h3>
              <p>{e.category}</p>
              <div className="price">₹{e.price}</div>
            </div>
          </div>
        ))}

        {events.length===0 && (
          <div style={{padding:30, color:'#6b7280'}}>No events found. Try adding sample events on the backend or start the backend server.</div>
        )}
      </div>
    </div>
  );
}
