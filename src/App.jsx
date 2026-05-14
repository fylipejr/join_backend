import { useState, useEffect } from "react";

const API_URL = "http://localhost:3000/compras";

export default function App() {
  const [compras, setCompras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao buscar dados da API");
        return res.json();
      })
      .then((data) => {
        console.log("Dados recebidos da API:", data);
        setCompras(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🛒 Lista de Compras</h1>

      {loading && <p style={styles.status}>Carregando...</p>}
      {error && <p style={{ ...styles.status, color: "#e74c3c" }}>Erro: {error}</p>}

      {!loading && !error && (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Pessoa</th>
              <th style={styles.th}>Item</th>
              <th style={styles.th}>Preço</th>
            </tr>
          </thead>
          <tbody>
            {compras.map((compra, index) => (
              <tr key={index} style={index % 2 === 0 ? styles.trEven : styles.trOdd}>
                <td style={styles.td}>{compra.pessoa}</td>
                <td style={styles.td}>{compra.item}</td>
                <td style={styles.td}>
                  R$ {parseFloat(compra.preco).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "sans-serif",
  },
  title: {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#2c3e50",
  },
  status: {
    fontSize: "16px",
    color: "#7f8c8d",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    overflow: "hidden",
  },
  th: {
    background: "#2c3e50",
    color: "#fff",
    padding: "12px 16px",
    textAlign: "left",
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  td: {
    padding: "12px 16px",
    fontSize: "15px",
    color: "#2c3e50",
  },
  trEven: {
    background: "#f9f9f9",
  },
  trOdd: {
    background: "#fff",
  },
};