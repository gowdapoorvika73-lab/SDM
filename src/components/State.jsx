import React from 'react'
import { useState,useEffect } from 'react'


export default function State() {
    //const[state,setState]=useState[Initialvalue]
    const [text,setText]=useState("MERN")
    const [num,setNum]=useState(0)
    const [dark,setDark]=useState(false)
    const addnum=()=>{
        setNum(num+1)
        
    }
    const subnum=()=>{
        setNum(num-1)
    }
    //ternary operator
    //condition? true block:false block
    //useEffect(function,[dependecy array])
    useEffect(()=>{
         console.log("hye this is the useEffect")
    },[num,dark])
  return (
    <div style={{background:dark?"black":"white"}}>
        <p>{text}</p>
        <button onClick={()=>setText("monogodb express react node")}>change text</button>
        
        <br/>
        <button onClick={addnum}>+</button>
        <p>{num}</p>
        <button onClick={subnum}>-</button>
        <button onClick={()=>setDark(!dark)}>toggle</button>
    </div>
  )
}
