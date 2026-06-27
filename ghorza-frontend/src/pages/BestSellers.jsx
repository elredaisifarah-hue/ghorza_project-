import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

function BestSellers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/products/get_bestsellers.php")
      .then((res) => {
        if (res.data.success) {
          setProducts(res.data.products);
        } else {
          setError("تعذّر جلب المنتجات");
        }
      })
      .catch(() => setError("خطأ في الاتصال بالخادم"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div dir="rtl" style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>🔥 الأكثر مبيعاً</h1>
        <p style={styles.subtitle}>أفضل المنتجات وأكثرها طلباً</p>
      </header>

      <main style={styles.main}>
        {loading && <p style={styles.msg}>جاري التحميل...</p>}
        {error && <p style={{ ...styles.msg, color: "red" }}>{error}</p>}

        {!loading && !error && (
          <div className="ghorza-grid">
            {products.map((p, index) => (
              <Link
                key={p.product_id}
                to={`/product/${p.product_id}`}
                className="ghorza-card"
              >
                <div style={styles.imageBox}>
                  {p.image ? (
                    <img src={p.image} alt={p.name} style={styles.image}
                      onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  ) : null}
                  <span style={{ ...styles.noImage, display: p.image ? "none" : "flex" }}>
                    صورة المنتج
                  </span>
                  <span style={styles.rankBadge}>#{index + 1}</span>
                </div>
                <div style={styles.cardBody}>
                  <span style={styles.storeName}>{p.store_name}</span>
                  <h3 style={styles.productName}>{p.name}</h3>
                  <span style={styles.cat}>{p.category_name}</span>
                  <div style={styles.cardFooter}>
                    <span style={styles.price}>{p.price} ج.م</span>
                    <button style={styles.button}>أضف للسلة</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <p style={styles.msg}>لا توجد منتجات حالياً</p>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh" },
  header: {
    background: "linear-gradient(135deg, #c8102e, #7a0c1e)",
    color: "#fff",
    padding: "40px 20px",
    textAlign: "center",
  },
  title: { fontSize: 32, margin: 0 },
  subtitle: { fontSize: 16, marginTop: 8, opacity: 0.9 },
  main: { maxWidth: 1100, margin: "0 auto", padding: "40px 20px" },
  msg: { textAlign: "center", fontSize: 16, padding: 40 },
  imageBox: {
    position: "relative",
    height: 180,
    background: "#f0ebe3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%", objectFit: "cover" },
  noImage: { color: "#999", fontSize: 14, alignItems: "center", justifyContent: "center", width: "100%", height: "100%" },
  rankBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    background: "#c8102e",
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    width: 32,
    height: 32,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  cardBody: { padding: 14 },
  storeName: { fontSize: 11, color: "#007a3d", fontWeight: "bold" },
  productName: { fontSize: 15, margin: "6px 0 4px" },
  cat: { fontSize: 11, color: "#999" },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 },
  price: { fontSize: 16, fontWeight: "bold", color: "#c8102e" },
  button: { background: "#1a1a1a", color: "#fff", border: "none", padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12 },
  empty: { textAlign: "center", color: "#999", fontSize: 16, marginTop: 40 },
};

export default BestSellers;