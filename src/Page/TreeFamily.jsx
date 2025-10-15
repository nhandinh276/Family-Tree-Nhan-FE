import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/familyTreePage.css";
import "../styles/sidebar.css";

export default function TreeFamily() {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/login"); // quay lại trang Login.jsx
    };

    return (
        <div className="family-page" style={{ display: "flex", height: "100vh", color: "#fff" }}>
            {/* ===== SIDEBAR ===== */}
            <div
                className="sidebar"
                style={{
                    width: 300,
                    background: "#1e1e2f",
                    padding: 20,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <h2 style={{ color: "#ffcc00", textAlign: "center" }}>➕ Thêm người</h2>

                <input placeholder="Tên" style={{ width: "100%", padding: 10, marginTop: 10, borderRadius: 6 }} />
                <select
                    style={{
                        width: "100%",
                        background: "#2e2e3f",
                        border: "none",
                        padding: 10,
                        marginTop: 10,
                        borderRadius: 6,
                        color: "#fff",
                    }}
                >
                    <option value="">-- Chọn cấp bậc --</option>
                </select>

                <input placeholder="Tuổi" style={{ width: "100%", padding: 10, marginTop: 10, borderRadius: 6 }} />
                <input placeholder="Ngày sinh (VD: 10/10/1980)" style={{ width: "100%", padding: 10, marginTop: 10, borderRadius: 6 }} />
                <input placeholder="Ngày mất (tùy chọn)" style={{ width: "100%", padding: 10, marginTop: 10, borderRadius: 6 }} />

                <button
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
                    + Thêm
                </button>

                <hr style={{ borderColor: "#2e2e3f", margin: "16px 0" }} />

                <input
                    placeholder="Tìm theo tên..."
                    style={{
                        width: "100%",
                        padding: 8,
                        borderRadius: 6,
                        border: "none",
                        background: "#2e2e3f",
                        color: "#fff",
                    }}
                />

                <select
                    style={{
                        width: "100%",
                        marginTop: 8,
                        padding: 8,
                        borderRadius: 6,
                        border: "none",
                        background: "#2e2e3f",
                        color: "#fff",
                    }}
                >
                    <option value="all">Tất cả mối quan hệ</option>
                    <option value="parent">Parent</option>
                    <option value="spouse">Spouse</option>
                    <option value="sibling">Sibling</option>
                </select>

                <div style={{ marginTop: 10, color: "#ffcc00", fontWeight: 600 }}>Thành viên</div>

                <div
                    className="member-list"
                    style={{
                        overflowY: "auto",
                        maxHeight: "calc(100vh - 460px)",
                        marginTop: 8,
                    }}
                ></div>

                <button
                    style={{
                        marginTop: "auto",
                        background: "linear-gradient(135deg,#ff4d4d,#d43a3a)",
                        color: "#fff",
                        border: "none",
                        width: "100%",
                        padding: 10,
                        borderRadius: 6,
                        cursor: "pointer",
                    }}
                >
                    🗑️ Xóa hết dữ liệu
                </button>
            </div>

            {/* ===== MAIN AREA ===== */}
            <div className="main-area" style={{ flex: 1, position: "relative", background: "#0f0f1a" }}>
                <div
                    className="greeting-badge"
                    style={{
                        position: "absolute",
                        color: "#ffcc00",
                        fontWeight: "bold",
                        background: "rgba(255,255,255,0.05)",
                        padding: "6px 12px",
                        borderRadius: 8,
                    }}
                >
                    Xin chào
                </div>

                <button
                    className="save-btn"
                    style={{
                        position: "absolute",
                        top: 10,
                        right: 140,
                        background: "#4CAF50",
                        border: "none",
                        padding: "8px 14px",
                        borderRadius: 6,
                        color: "#fff",
                        cursor: "pointer",
                    }}
                >
                    💾 Lưu vị trí
                </button>

                <button
                    className="btn-logout"
                    onClick={handleLogout}
                    style={{
                        position: "absolute",
                        top: 52,
                        right: 135,
                        background: "#ff4d4d",
                        border: "none",
                        padding: "8px 14px",
                        borderRadius: 6,
                        color: "#fff",
                        cursor: "pointer",
                    }}
                >
                    🔓 Đăng xuất
                </button>
            </div>
        </div>
    );
}
