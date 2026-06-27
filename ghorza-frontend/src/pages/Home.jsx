import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import API from "../api/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/products/get_products.php")
      .then((res) => {
        if (res.data.success) {
          setProducts(res.data.products);
        } else {
          setError("تعذّر جلب المنتجات");
        }
      })
      .catch(() => setError("خطأ في الاتصال بالخادم"))
      .finally(() => setLoading(false));

    API.get("/products/get_categories.php").then((res) => {
      if (res.data.success) setCategories(res.data.categories);
    });

    API.get("/products/get_bestsellers.php").then((res) => {
      if (res.data.success) setBestSellers(res.data.products);
    });
  }, []);

  const categoryBoxes = categories.map((cat) => {
    const catProducts = products.filter(
      (p) => p.category_name === cat.category_name
    );
    const firstImage = catProducts.find((p) => p.image)?.image || null;
    return {
      id: cat.category_id,
      name: cat.category_name,
      count: catProducts.length,
      image: firstImage,
    };
  });

  // صورة بوكس الأكثر مبيعاً (من أول منتج أكثر مبيعاً عنده صورة)
  const bestSellerImage = bestSellers.find((p) => p.image)?.image || null;

  return (
    <div dir="rtl" style={styles.page}>
      <header style={styles.header}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
          <Logo size={48} nameColor="#c8102e" />
        </div>
        <p style={styles.tagline}>متاجر فلسطينية في مكان واحد</p>
      </header>

      <section style={styles.banner}>
        <h2 style={styles.bannerTitle}>تراثنا بين يديك</h2>
        <p style={styles.bannerText}>
          اكتشف منتجات من أجمل المتاجر الفلسطينية
        </p>
      </section>

      <main style={styles.main}>
        <h2 style={styles.sectionTitle}>تسوّق حسب القسم</h2>

        {loading && <p style={styles.msg}>جاري التحميل...</p>}
        {error && <p style={{ ...styles.msg, color: "red" }}>{error}</p>}

        {!loading && !error && (
          <div style={styles.boxGrid}>
            {/* بوكس الأكثر مبيعاً (أول بوكس) */}
            {bestSellers.length > 0 && (
              <Link to="/bestsellers" style={styles.box}>
                <div style={styles.boxImageWrap}>
                  {bestSellerImage ? (
                    <img src={bestSellerImage} alt="الأكثر مبيعاً" style={styles.boxImage}
                      onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  ) : null}
                  <span style={{ ...styles.boxNoImage, display: bestSellerImage ? "none" : "flex" }}>
                    🔥
                  </span>
                  <div style={styles.boxOverlayRed}></div>
                  <div style={styles.boxContent}>
                    <span style={styles.fireBadge}>🔥 الأكثر طلباً</span>
                    <h3 style={styles.boxName}>الأكثر مبيعاً</h3>
                    <span style={styles.boxCount}>أفضل المنتجات</span>
                  </div>
                </div>
              </Link>
            )}

            {/* بوكسات الأقسام */}
            {categoryBoxes.map((box) => (
              <Link
                key={box.id}
                to={`/categories?cat=${box.id}`}
                style={styles.box}
              >
                <div style={styles.boxImageWrap}>
                  {box.image ? (
                    <img src={box.image} alt={box.name} style={styles.boxImage}
                      onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  ) : null}
                  <span style={{ ...styles.boxNoImage, display: box.image ? "none" : "flex" }}>
                    🧵
                  </span>
                  <div style={styles.boxOverlay}></div>
                  <div style={styles.boxContent}>
                    <h3 style={styles.boxName}>{box.name}</h3>
                    <span style={styles.boxCount}>{box.count} منتج</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && !error && categories.length === 0 && (
          <p style={styles.msg}>لا توجد أقسام حالياً</p>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh" },
  header: {
    background: "#1a1a1a",
    color: "#fff",
    padding: "20px 40px",
    textAlign: "center",
  },
  tagline: { margin: "6px 0 0", color: "#ccc" },
  banner: {
    background: "linear-gradient(135deg, #c8102e, #7a0c1e)",
    color: "#fff",
    padding: "60px 40px",
    textAlign: "center",
  },
  bannerTitle: { fontSize: 36, margin: 0 },
  bannerText: { fontSize: 18, marginTop: 12 },
  main: { maxWidth: 1100, margin: "0 auto", padding: "40px 20px" },
  sectionTitle: {
    fontSize: 26,
    borderRight: "5px solid #007a3d",
    paddingRight: 12,
    marginBottom: 24,
  },
  msg: { textAlign: "center", fontSize: 16 },
  boxGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 20,
  },
  box: {
    textDecoration: "none",
    borderRadius: 14,
    overflow: "hidden",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
    display: "block",
  },
  boxImageWrap: {
    position: "relative",
    height: 200,
    background: "#f0ebe3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  boxImage: { width: "100%", height: "100%", objectFit: "cover" },
  boxNoImage: {
    fontSize: 60,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
  boxOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.1))",
  },
  boxOverlayRed: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(200,16,46,0.85), rgba(200,16,46,0.2))",
  },
  boxContent: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    padding: 18,
    color: "#fff",
    textAlign: "right",
  },
  fireBadge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.25)",
    padding: "3px 10px",
    borderRadius: 12,
    fontSize: 12,
    marginBottom: 6,
  },
  boxName: { margin: 0, fontSize: 22, fontWeight: "bold" },
  boxCount: { fontSize: 14, opacity: 0.9 },
};

export default Home;