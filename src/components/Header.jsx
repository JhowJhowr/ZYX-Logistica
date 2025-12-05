import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();

  const linkStyle = (path) => ({
    color: "#fff",
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: 8,
    background:
      pathname === path ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.06)",
    fontWeight: 500,
    transition: "0.2s",
  });

  return (
    <header
      style={{
        background: "#0b5ed7",
        color: "#fff",
        padding: "18px 0",
        boxShadow: "0 4px 12px rgba(11,94,215,0.08)",
      }}
    >
      <div
        style={{
          width: "min(1100px, 95%)",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Logo + título */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src="/zyx.png"
            alt="ZYX Logo"
            style={{
              width: 44,
              height: 44,
              borderRadius: 8,
              background: "rgba(255,255,255,0.12)",
              padding: 6,
              objectFit: "contain",
            }}
          />
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>ZYX Logística</div>
            <div style={{ fontSize: 12, opacity: 0.9 }}>Sistema de Gestão</div>
          </div>
        </div>

        {/* NAV */}
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/" style={linkStyle("/")}>
            Inbound
          </Link>
          <Link to="/inventario" style={linkStyle("/inventario")}>
            Inventário
          </Link>
          <Link to="/expedicao" style={linkStyle("/expedicao")}>
            Outbound
          </Link>
          <Link to="/relatorios" style={linkStyle("/relatorios")}>
            Relatórios
          </Link>
        </nav>
      </div>
    </header>
  );
}
