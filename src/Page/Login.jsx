import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate("/treefamily"); // chuyển sang trang TreeFamily.jsx
    };

    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#0f0f1a",
                color: "#fff",
                padding: 20,
            }}
        >
            <form
                onSubmit={handleLogin}
                style={{
                    width: 360,
                    background: "#1e1e2f",
                    padding: 24,
                    borderRadius: 12,
                }}
            >
                <h2 style={{ textAlign: "center", color: "#ffcc00" }}>Đăng nhập</h2>

                <input
                    placeholder="Email"
                    style={{
                        width: "100%",
                        padding: 10,
                        marginTop: 10,
                        borderRadius: 6,
                    }}
                />

                <input
                    placeholder="Mật khẩu"
                    type="password"
                    style={{
                        width: "100%",
                        padding: 10,
                        marginTop: 10,
                        borderRadius: 6,
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: 10,
                        marginTop: 12,
                        background: "#357ABD",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        cursor: "pointer",
                    }}
                >
                    Đăng nhập
                </button>

                <div style={{ marginTop: 12, color: "#ccc", fontSize: 14 }}>
                    Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
                </div>
            </form>
        </div>
    );
}
