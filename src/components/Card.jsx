import React from 'react'
import React from 'react'
import axios from 'axios'
export default function Card({immage,name,price,pid}) {
const handleDelete = async(idd)=>{
    try {
        const del =await axios.delete(`http://localhost:5000/api/delete/${idd}`)
   
   consol .log(del)
 } catch (error) {
    console.log(error)
        
    }
}

  return (
    <div>Card
    <button onClick={()=>handleDelete(pid)}>
        Delete Product
    </button>
    </div>
  )
}
