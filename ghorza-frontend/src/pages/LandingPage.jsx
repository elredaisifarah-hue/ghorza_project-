import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

const HERO_IMAGE = "https://i.ibb.co/3YcQ0bJR/Pngtree-palestine-flag-and-keffiyeh-with-19016640.jpg";

function LandingPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products/get_products.php").then((res) => {
      if (res.data.success) setProducts(res.data.products.slice(0, 6));
    });
  }, []);

  return (
    <div dir="rtl" style={styles.page}>
      {/* القسم الرئيسي - Hero بصورة الكوفية والعلم */}
      <section style={styles.hero}>
        {/* طبقة التعتيم فوق الصورة */}
        <div style={styles.heroDim}></div>

        <div style={styles.heroContent}>
          <h1 style={styles.brandName}>غِرزة</h1>
          <div style={styles.divider}>
            <span style={styles.diamond}></span>
          </div>
          <p style={styles.welcome}>
            حيث يلتقي التراث الفلسطيني بالأناقة
          </p>
          <p style={styles.subWelcome}>
            منصّة تجمع أجمل المتاجر الفلسطينية — تطريز، أزياء، وإكسسوارات تحمل روح الوطن
          </p>

          <Link to="/shop" style={styles.shopBtn}>تسوّق الآن</Link>
        </div>
      </section>

      {/* قسم مقسّم: نص + زخرفة */}
      <section style={styles.splitSection}>
        <div style={styles.splitText}>
          <span style={styles.splitLabel}>قصتنا</span>
          <h2 style={styles.splitTitle}>كل غرزة تحكي حكاية</h2>
          <p style={styles.splitDesc}>
            من أنامل حرفيّات فلسطينيات، تُنسج كل قطعة بحبٍّ وإتقان.
            نجمع لكم في "غِرزة" إبداع المتاجر الفلسطينية في مكان واحد،
            لنوصّل تراثنا الأصيل إلى كل بيت.
          </p>
          <Link to="/shop" style={styles.splitBtn}>اكتشف المتاجر ←</Link>
        </div>
        <div style={styles.splitArt}>
          <svg viewBox="0 0 200 200" style={styles.artSvg} xmlns="http://www.w3.org/2000/svg">
            <rect width="200" height="200" fill="#faf7f2" />
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const x = col * 50 + 25;
                const y = row * 50 + 25;
                const colors = ["#c8102e", "#007a3d", "#1a1a1a"];
                const color = colors[(row + col) % 3];
                return (
                  <g key={`${row}-${col}`}>
                    <path d={`M${x} ${y - 18} L${x + 18} ${y} L${x} ${y + 18} L${x - 18} ${y} Z`}
                      fill={color} opacity="0.85" />
                    <path d={`M${x} ${y - 9} L${x + 9} ${y} L${x} ${y + 9} L${x - 9} ${y} Z`}
                      fill="#faf7f2" />
                  </g>
                );
              })
            )}
          </svg>
        </div>
      </section>

      {/* معرض المنتجات */}
      {products.length > 0 && (
        <section style={styles.gallery}>
          <h2 style={styles.galleryTitle}>لمحة من منتجاتنا</h2>
          <div style={styles.galleryGrid}>
            {products.map((p) => (
              <Link key={p.product_id} to={`/product/${p.product_id}`} style={styles.galleryItem}>
                {p.image ? (
                  <img src={p.image} alt={p.name} style={styles.galleryImg}
                    onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                ) : null}
                <span style={{ ...styles.galleryNoImg, display: p.image ? "none" : "flex" }}>🧵</span>
                <div style={styles.galleryOverlay}>
                  <span style={styles.galleryName}>{p.name}</span>
                  <span style={styles.galleryPrice}>{p.price} ج.م</span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 30 }}>
            <Link to="/shop" style={styles.shopBtn}>عرض كل المنتجات</Link>
          </div>
        </section>
      )}
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#faf7f2" },
  hero: {
    position: "relative",
    backgroundImage: `url(${HERO_IMAGE})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    padding: "120px 20px 130px",
    textAlign: "center",
    overflow: "hidden",
  },
  heroDim: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.65))",
  },
  heroContent: { position: "relative", zIndex: 2, maxWidth: 700, margin: "0 auto" },
  brandName: {
    fontSize: 88,
    color: "#fff",
    margin: 0,
    fontWeight: "bold",
    textShadow: "0 4px 30px rgba(0,0,0,0.8), 0 0 60px rgba(0,0,0,0.6)",
    letterSpacing: 3,
  },
  divider: {
    width: 120,
    height: 3,
    background: "linear-gradient(90deg, transparent, #c8102e, transparent)",
    margin: "20px auto 28px",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  diamond: {
    width: 12,
    height: 12,
    background: "#c8102e",
    transform: "rotate(45deg)",
    boxShadow: "0 0 12px rgba(200,16,46,0.9)",
  },
  welcome: {
    fontSize: 27,
    color: "#fff",
    margin: "0 0 14px",
    fontWeight: "bold",
    textShadow: "0 2px 16px rgba(0,0,0,0.8)",
  },
  subWelcome: {
    fontSize: 16,
    color: "rgba(255,255,255,0.92)",
    margin: "0 auto 40px",
    maxWidth: 520,
    lineHeight: 1.9,
    textShadow: "0 2px 12px rgba(0,0,0,0.8)",
  },
  shopBtn: {
    display: "inline-block",
    background: "linear-gradient(135deg, #e01235, #a30d24)",
    color: "#fff",
    padding: "17px 52px",
    borderRadius: 50,
    textDecoration: "none",
    fontSize: 18,
    fontWeight: "bold",
    boxShadow: "0 8px 28px rgba(200,16,46,0.6), inset 0 1px 0 rgba(255,255,255,0.2)",
    border: "1px solid rgba(255,255,255,0.15)",
  },
  splitSection: {
    display: "flex",
    flexWrap: "wrap",
    maxWidth: 1100,
    margin: "0 auto",
    padding: "80px 20px",
    gap: 40,
    alignItems: "center",
  },
  splitText: { flex: "1 1 380px" },
  splitLabel: {
    color: "#c8102e",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  splitTitle: { fontSize: 36, margin: "10px 0 20px", color: "#1a1a1a" },
  splitDesc: { fontSize: 16, color: "#555", lineHeight: 2, marginBottom: 28 },
  splitBtn: {
    color: "#007a3d",
    fontSize: 16,
    fontWeight: "bold",
    textDecoration: "none",
  },
  splitArt: { flex: "1 1 320px", display: "flex", justifyContent: "center" },
  artSvg: {
    width: "100%",
    maxWidth: 360,
    borderRadius: 16,
    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
  },
  gallery: { maxWidth: 1100, margin: "0 auto", padding: "40px 20px 80px" },
  galleryTitle: {
    fontSize: 30,
    textAlign: "center",
    marginBottom: 40,
    color: "#1a1a1a",
  },
  galleryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 16,
  },
  galleryItem: {
    position: "relative",
    height: 240,
    borderRadius: 14,
    overflow: "hidden",
    background: "#f0ebe3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
  },
  galleryImg: { width: "100%", height: "100%", objectFit: "cover" },
  galleryNoImg: { fontSize: 50, alignItems: "center", justifyContent: "center", width: "100%", height: "100%" },
  galleryOverlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
    padding: "20px 14px 14px",
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  galleryName: { color: "#fff", fontSize: 15, fontWeight: "bold" },
  galleryPrice: { color: "#ffd700", fontSize: 14, fontWeight: "bold" },
};

export default LandingPage;