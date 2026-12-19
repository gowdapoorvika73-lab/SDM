
import React, { useState, useEffect } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [data, setData] = useState({
        pname: '',
        pimage: '',
        pprice: 0
    })

    const [product, setProduct] = useState([])

    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handlesubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("data added")
            fetchData()
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/retrive")
            setProduct(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()}
    , [product])

    const inputStyle = {
        width: "100%",
        padding: "12px 15px",
        marginTop: "8px",
        marginBottom: "18px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "15px",
        outline: "none",
        boxSizing: "border-box",
        backgroundColor: "#f9fafb"
    }

    const labelStyle = {
        fontSize: "14px",
        fontWeight: "600",
        color: "#374151"
    }

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #eef2ff, #fdf2f8)",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif"
        }}>

            <h1 style={{
                textAlign: "center",
                color: "#312e81",
                marginBottom: "30px",
                fontSize: "32px"
            }}>
                Product Management
            </h1>

            {/* Form Section */}
            <div style={{
                maxWidth: "450px",
                margin: "0 auto 45px",
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "16px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.08)"
            }}>

                <h2 style={{
                    textAlign: "center",
                    color: "#4338ca",
                    marginTop: "0",
                    marginBottom: "25px"
                }}>
                    Add New Product
                </h2>

                <label style={labelStyle}>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handlechange}
                    value={data.pname}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Image URL</label>
                <input
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handlechange}
                    value={data.pimage}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Price (₹)</label>
                <input
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handlechange}
                    value={data.pprice}
                    style={inputStyle}
                />

                <button
                    onClick={handlesubmit}
                    style={{
                        width: "100%",
                        padding: "13px",
                        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        marginTop: "5px",
                        boxShadow: "0 4px 12px rgba(79,70,229,0.25)"
                    }}
                >
                    + Add Product
                </button>
            </div>

            {/* Products Section */}
            <div style={{
                maxWidth: "1200px",
                margin: "auto"
            }}>

                <h2 style={{
                    color: "#312e81",
                    marginBottom: "25px",
                    textAlign: "center",
                    fontSize: "26px"
                }}>
                    Our Products ({product.length})
                </h2>

                <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "25px"
                }}>
                    {product.map((prod, idx) => (
                        <Card
                            key={idx}
                            name={prod.pname}
                            image={prod.pimage}
                            price={prod.pprice}
                            pid={prod._id}
                        />
                    ))}
                </div>

            </div>
        </div>
    )
}
