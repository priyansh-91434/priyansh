import React, { useEffect, useState } from 'react'
export default function Clock() {
const[time,setTime]=useState("");
useEffect(()=>{
const id=setInterval(()=>
setTime(new Date().toLocaleTimeString(),1000)
);
return()=>clearInterval(id);
},[]);
return (
<div>
<div className='card border-primary mb-3'>
<h2>Digital Clock</h2>
<h1 style={{color:"blue"}}>{time}</h1>
</div>
</div>
)
}
