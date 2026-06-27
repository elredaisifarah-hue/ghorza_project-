import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../api/api";

function Categories() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    category_id: searchParams.get("cat") || "",
    color: "",
    size: "",
    min_price: "",
    max_price: "",
    search: "",
  });

  useEffect(() => {
    API.get("/products/get_categories.php").then((res) => {
      if (res.data.success) setCategories(res.data.categories);
    });
  }, []);

  // عند تغيّر التصنيف في الرابط (الضغط على قسم آخر)
  useEffect(() => {
    const catFromUrl = searchParams.get("cat") || "";
    setFilters((prev) => ({ ...prev, category_id: catFromUrl }));
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    Object.keys(filters).forEach((key) => {
      if (filters[key]) params[key] = filters[key];
    });

    API.get("/products/get_products.php", { params })
      .then((res) => {
        if (res.data.success) setProducts(res.data.products);
      })
      .finally(() => setLoading(false));
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      category_id: "",
      color: "",
      size: "",
      min_price: "",
      max_price: "",
      search: "",
    });
  };

  // عرض النجوم
  const renderStars = (rating) => {
    const r = Math.round(rating);
    return "★★★★★".slice(0, r) + "☆☆☆☆☆".slice(0, 5 - r);
  };

  return (
    <div dir="rtl" style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.logo}>غِرزة</h1>
        <p style={styles.tagline}>تصفّح حسب التصنيف</p>
      </header>

      <div className="ghorza-layout">
        <aside className="ghorza-sidebar" style={styles.sidebar}>
          <h3 style={styles.filterTitle}>الفلاتر</h3>

          <label style={styles.label}>بحث</label>
          <input
            style={styles.input}
            placeholder="اسم المنتج..."
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
          />

          <label style={styles.label}>التصنيف</label>
          <select
            style={styles.input}
            value={filters.category_id}
            onChange={(e) => updateFilter("category_id", e.target.value)}
          >
            <option value="">الكل</option>
            {categories.map((c) => (
              <option key={c.category_id} value={c.category_id}>
                {c.category_name}
              </option>
            ))}
          </select>

          <label style={styles.label}>اللون</label>
          <input
            style={styles.input}
            placeholder="مثلاً: أسود"
            value={filters.color}
            onChange={(e) => updateFilter("color", e.target.value)}
          />

          <label style={styles.label}>المقاس</label>
          <input
            style={styles.input}
            placeholder="مثلاً: M"
            value={filters.size}
            onChange={(e) => updateFilter("size", e.target.value)}
          />

          <label style={styles.label}>السعر</label>
          <div style={styles.priceRow}>
            <input
              style={styles.input}
              type="number"
              placeholder="من"
              value={filters.min_price}
              onChange={(e) => updateFilter("min_price", e.target.value)}
            />
            <input
              style={styles.input}
              type="number"
              placeholder="إلى"
              value={filters.max_price}
              onChange={(e) => updateFilter("max_price", e.target.value)}
            />
          </div>

          <button style={styles.resetBtn} onClick={resetFilters}>
            مسح الفلاتر
          </button>
        </aside>

        <main style={styles.main}>
          <p style={styles.count}>
            {loading ? "جاري التحميل..." : `${products.length} منتج`}
          </p>

          <div className="ghorza-grid">
            {products.map((p) => (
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
                </div>
                <div style={styles.cardBody}>
                  <span style={styles.storeName}>{p.store_name}</span>
                  <h3 style={styles.productName}>{p.name}</h3>
                  <span style={styles.cat}>{p.category_name}</span>
                  {p.review_count > 0 && (
                    <div style={styles.rating}>
                      <span style={styles.stars}>{renderStars(p.avg_rating)}</span>
                      <span style={styles.ratingNum}>({p.review_count})</span>
                    </div>
                  )}
                  <div style={styles.cardFooter}>
                    <span style={styles.price}>{p.price} ج.م</span>
                    <button style={styles.button}>أضف للسلة</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {!loading && products.length === 0 && (
            <p style={styles.empty}>لا توجد منتجات مطابقة للفلاتر</p>
          )}
        </main>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh" },
  header: { background: "#1a1a1a", color: "#fff", padding: "20px 40px", textAlign: "center" },
  logo: { fontSize: 30, margin: 0, color: "#c8102e" },
  tagline: { margin: "6px 0 0", color: "#ccc" },
  sidebar: { background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
  filterTitle: { fontSize: 20, marginTop: 0, borderRight: "4px solid #007a3d", paddingRight: 10 },
  label: { display: "block", fontSize: 13, fontWeight: "bold", margin: "14px 0 6px" },
  input: { width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #ddd", fontSize: 13, boxSizing: "border-box", marginBottom: 4 },
  priceRow: { display: "flex", gap: 8 },
  resetBtn: { width: "100%", marginTop: 18, padding: 10, background: "#c8102e", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13 },
  main: { flex: 1, width: "100%" },
  count: { fontSize: 15, color: "#666", marginTop: 0 },
  imageBox: { height: 180, background: "#f0ebe3", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" },
  image: { width: "100%", height: "100%", objectFit: "cover" },
  noImage: { color: "#999", fontSize: 14, alignItems: "center", justifyContent: "center", width: "100%", height: "100%" },
  cardBody: { padding: 14 },
  storeName: { fontSize: 11, color: "#007a3d", fontWeight: "bold" },
  productName: { fontSize: 15, margin: "6px 0 4px" },
  cat: { fontSize: 11, color: "#999" },
  rating: { display: "flex", alignItems: "center", gap: 4, marginTop: 6 },
  stars: { color: "#f5a623", fontSize: 13, letterSpacing: 1 },
  ratingNum: { fontSize: 11, color: "#999" },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 },
  price: { fontSize: 16, fontWeight: "bold", color: "#c8102e" },
  button: { background: "#1a1a1a", color: "#fff", border: "none", padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12 },
  empty: { textAlign: "center", color: "#999", fontSize: 16, marginTop: 40 },
};

export default Categories;