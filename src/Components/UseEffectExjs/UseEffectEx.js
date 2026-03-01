import React from 'react'
import { useEffect, useState } from 'react';
export default function UseEffectEx() {
const[name,setName]=useState('Ayushi');
useEffect(()=>{
document.title=`Welcome ${name}`;
},[name])
return (
<div>
<input type="text" value={name}
onChange={(e)=>setName(e.target.value)}></input>
<p style={{color: 'red'}} >Note: As you type username it
reflect on title tab.</p>
</div>
)
}