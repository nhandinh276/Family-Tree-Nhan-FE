import React from "react";
import { Link } from "react-router-dom";

export default function Register() {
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
                style={{
                    width: 380,
                    background: "#1e1e2f",
                    padding: 24,
                    borderRadius: 12,
                }}
            >
                <h2 style={{ textAlign: "center", color: "#ffcc00" }}>Đăng ký</h2>

                <input
                    placeholder="Tên"
                    style={{
                        width: "100%",
                        padding: 10,
                        marginTop: 10,
                        borderRadius: 6,
                    }}
                />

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
                    style={{
                        width: "100%",
                        padding: 10,
                        marginTop: 12,
                        background: "#357ABD",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                    }}
                >
                    Tạo tài khoản
                </button>

                <div style={{ marginTop: 12, color: "#ccc", fontSize: 14 }}>
                    Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
                </div>
            </form>
        </div>
    );
}
