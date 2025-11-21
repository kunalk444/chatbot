
import { useState } from 'react';
import './App.css'
import { useRef } from 'react';

function App() {
  const inpRef = useRef(null);
  const [messages,setMessages]=useState([]);
  async function handleMessage(){
    const msg=inpRef.current.value;
    inpRef.current.value="";
    setMessages(prev=>[...prev,{role:"user",content:msg}]);
    const res=await fetch("http://localhost:5001/sendmessage",{
        method:'POST',
        body:JSON.stringify({msg}),
        headers:{
          'Content-type':'application/json',
        },
        credentials:'include'
    });
    const data = await res.json();
    if(data.success)setMessages(prev=>[...prev,data.message]);
  }

  return (
   <div className="chat-wrapper">
      <div className="chat-area">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            <div className="role">{m.role}</div>
            <div>{m.content}</div>
          </div>
        ))}
      </div>
      <div className="input-box">
        <input ref={inpRef} placeholder="Type a message..." />
        <button onClick={handleMessage}>Send</button>
  </div>
</div>
  )
}

export default App
