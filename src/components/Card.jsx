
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
        fetchData()
    }, [])

    const inputStyle = {
        width: "100%",
        padding: "14px",
        marginTop: "8px",
        marginBottom: "20px",
        border: "1px solid #334155",
        borderRadius: "10px",
        fontSize: "15px",
        outline: "none",
        boxSizing: "border-box",
        backgroundColor: "#1e293b",
        color: "white",
        transition: "0.3s"
    }

    const labelStyle = {
        fontSize: "14px",
        fontWeight: "600",
        color: "#cbd5e1",
        letterSpacing: "0.5px"
    }

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f172a, #1e1b4b, #312e81)",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif",
            color: "white"
        }}>

            {/* Header */}
            <div style={{
                textAlign: "center",
                marginBottom: "40px"
            }}>
                <h1 style={{
                    fontSize: "36px",
                    fontWeight: "bold",
                    marginBottom: "10px",
                    background: "linear-gradient(90deg, #38bdf8, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                }}>
                    ✦ Product Dashboard
                </h1>

                <p style={{
                    color: "#94a3b8",
                    fontSize: "15px"
                }}>
                    Manage your products in one place
                </p>
            </div>

            {/* Form Section */}
            <div style={{
                maxWidth: "480px",
                margin: "0 auto 55px",
                background: "rgba(30, 41, 59, 0.85)",
                padding: "35px",
                borderRadius: "20px",
                border: "1px solid #475569",
                boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
                boxSizing: "border-box"
            }}>

                <h2 style={{
                    textAlign: "center",
                    color: "#e2e8f0",
                    marginTop: "0",
                    marginBottom: "30px",
                    fontSize: "23px"
                }}>
                    + Add New Product
                </h2>

                <label style={labelStyle}>PRODUCT NAME</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handlechange}
                    value={data.pname}
                    style={inputStyle}
                />

                <label style={labelStyle}>PRODUCT IMAGE URL</label>
                <input
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handlechange}
                    value={data.pimage}
                    style={inputStyle}
                />

                <label style={labelStyle}>PRODUCT PRICE (₹)</label>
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
                        padding: "15px",
                        background: "linear-gradient(90deg, #6366f1, #a855f7)",
                        color: "white",
                        border: "none",
                        borderRadius: "10px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        marginTop: "10px",
                        boxShadow: "0 5px 20px rgba(99,102,241,0.35)",
                        transition: "0.3s"
                    }}
                >
                    + Add Product
                </button>
            </div>

            {/* Products Section */}
            <div style={{
                maxWidth: "1250px",
                margin: "auto"
            }}>

                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "15px",
                    marginBottom: "30px",
                    borderBottom: "1px solid #475569",
                    paddingBottom: "15px"
                }}>

                    <h2 style={{
                        color: "#f1f5f9",
                        fontSize: "25px",
                        margin: "0"
                    }}>
                        Our Products
                    </h2>

                    <span style={{
                        background: "linear-gradient(90deg, #6366f1, #a855f7)",
                        padding: "9px 18px",
                        borderRadius: "20px",
                        fontSize: "14px",
                        fontWeight: "bold"
                    }}>
                        Total Products: {product.length}
                    </span>

                </div>

                <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "30px",
                    padding: "10px"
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
