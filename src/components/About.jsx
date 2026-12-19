import React from 'react'
import {useNavigate} from "react-router-dom"

export default function About() {
  const nav =useNavigate();
  return (
    <div>About
    <button onClick={()=>nav("/")}>Home</button>
      <button onClick={()=>nav("/product")}>Product</button>
      </div>
  )
}
