import React from 'react'
import Card from './Card'
import ScreenImg from'../assets/image.png'
import {useNavigate} from "react-router-dom"

export default function Product() {
  const nav=useNavigate();
  return (
    <>
    <div style={{display:"flex",gap:"10px"}}>Product
    <Card image={ScreenImg} name={"Mobile"} price={"15000"}/>
     <Card image={ScreenImg} name={"tv"} price={"55000"}/>
      <Card image={ScreenImg} name={"powerbank"} price={"5000"}/>
      <button onClick={()=>nav("/")}>Home</button>
      <button onClick={()=>nav("/sdm")}>About</button>

      </div>
    </>
  )
}
