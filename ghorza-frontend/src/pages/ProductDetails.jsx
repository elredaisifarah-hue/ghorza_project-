import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [added, setAdded] = useState(false);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // حالة التقييمات
  const [reviews, setReviews] = useState([]);
  const [average, setAverage] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [myRating, setMyRating] = useState(0);
  const [myComment, setMyComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/products/get_product.php", { params: { product_id: id } })
      .then((res) => {
        if (res.data.success) {
          setProduct(res.data.product);
        } else {
          setError("المنتج غير موجود");
        }
      })
      .catch(() => setError("خطأ في الاتصال بالخادم"))
      .finally(() => setLoading(false));

    loadReviews();
  }, [id]);

  const loadReviews = () => {
    API.get("/reviews/get_reviews.php", { params: { product_id: id } })
      .then((res) => {
        if (res.data.success) {
          setReviews(res.data.reviews);
          setAverage(res.data.average);
          setReviewCount(res.data.count);
        }
      });
  };

  const submitReview = () => {
    if (!user) {
      setReviewMsg("يجب تسجيل الدخول لكتابة تقييم");
      return;
    }
    if (myRating < 1) {
      setReviewMsg("الرجاء اختيار عدد النجوم");
      return;
    }

    setSubmitting(true);
    setReviewMsg("");

    API.post("/reviews/add_review.php", {
      product_id: id,
      user_id: user.user_id,
      rating: myRating,
      comment: myComment,
    })
      .then((res) => {
        if (res.data.success) {
          setReviewMsg("تم إضافة تقييمك بنجاح ✓");
          setMyRating(0);
          setMyComment("");
          loadReviews();
        } else {
          setReviewMsg(res.data.message || "تعذّر إضافة التقييم");
        }
      })
      .catch(() => setReviewMsg("خطأ في الاتصال بالخادم"))
      .finally(() => setSubmitting(false));
  };

  // عرض النجوم (للقراءة)
  const renderStars = (rating) => {
    return "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);
  };

  if (loading) return <p style={styles.msg} dir="rtl">جاري التحميل...</p>;
  if (error) return <p style={{ ...styles.msg, color: "red" }} dir="rtl">{error}</p>;

  return (
    <div dir="rtl" style={styles.page}>
      <div style={styles.container}>
        <div style={styles.imageBox}>
          {product.image ? (
            <img src={product.image} alt={product.name} style={styles.image}
              onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
          ) : null}
          <span style={{ ...styles.noImage, display: product.image ? "none" : "flex" }}>
            صورة المنتج
          </span>
        </div>

        <div style={styles.details}>
          <Link to={`/store/${product.store_id}`} style={styles.storeLink}>
            {product.store_name}
          </Link>
          <h1 style={styles.name}>{product.name}</h1>
          <span style={styles.category}>{product.category_name}</span>

          {reviewCount > 0 && (
            <div style={styles.ratingSummary}>
              <span style={styles.starsGold}>{renderStars(Math.round(average))}</span>
              <span style={styles.ratingText}>{average} ({reviewCount} تقييم)</span>
            </div>
          )}

          <div style={styles.price}>{product.price} ج.م</div>

          {product.description && (
            <div style={styles.descBox}>
              <h3 style={styles.descTitle}>وصف المنتج</h3>
              <p style={styles.descText}>{product.description}</p>
            </div>
          )}

          <div style={styles.attrs}>
            {product.color && (
              <div style={styles.attr}>
                <span style={styles.attrLabel}>اللون:</span> {product.color}
              </div>
            )}
            {product.size && (
              <div style={styles.attr}>
                <span style={styles.attrLabel}>المقاس:</span> {product.size}
              </div>
            )}
            <div style={styles.attr}>
              <span style={styles.attrLabel}>المتوفر:</span>{" "}
              {product.stock > 0 ? `${product.stock} قطعة` : "غير متوفر"}
            </div>
          </div>

          <button
            style={styles.button}
            disabled={product.stock <= 0}
            onClick={() => {
              addToCart(product);
              setAdded(true);
              setTimeout(() => setAdded(false), 2000);
            }}
          >
            {product.stock <= 0
              ? "نفذت الكمية"
              : added
              ? "تمت الإضافة ✓"
              : "أضف للسلة"}
          </button>

          {product.store_description && (
            <div style={styles.storeBox}>
              <h3 style={styles.storeBoxTitle}>عن المتجر</h3>
              <p style={styles.storeDesc}>{product.store_description}</p>
            </div>
          )}
        </div>
      </div>

      {/* قسم التقييمات */}
      <div style={styles.reviewsContainer}>
        <h2 style={styles.reviewsTitle}>التقييمات والآراء</h2>

        {/* نموذج كتابة تقييم */}
        <div style={styles.reviewForm}>
          <h3 style={styles.formTitle}>شاركنا رأيك</h3>

          <div style={styles.starsInput}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                style={{
                  ...styles.starBtn,
                  color: star <= myRating ? "#f5a623" : "#ddd",
                }}
                onClick={() => setMyRating(star)}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            style={styles.textarea}
            placeholder="اكتب رأيك في المنتج..."
            value={myComment}
            onChange={(e) => setMyComment(e.target.value)}
          />

          {reviewMsg && (
            <p style={{
              ...styles.reviewMsg,
              background: reviewMsg.includes("✓") ? "#e8f5e9" : "#fff3e0",
              color: reviewMsg.includes("✓") ? "#2e7d32" : "#e65100",
            }}>
              {reviewMsg}
            </p>
          )}

          <button style={styles.submitBtn} onClick={submitReview} disabled={submitting}>
            {submitting ? "جاري الإرسال..." : "إرسال التقييم"}
          </button>
        </div>

        {/* قائمة التقييمات */}
        {reviews.length === 0 ? (
          <p style={styles.noReviews}>لا توجد تقييمات بعد. كن أول من يقيّم هذا المنتج!</p>
        ) : (
          <div style={styles.reviewsList}>
            {reviews.map((r) => (
              <div key={r.review_id} style={styles.reviewCard}>
                <div style={styles.reviewHeader}>
                  <span style={styles.reviewUser}>{r.user_name}</span>
                  <span style={styles.starsGold}>{renderStars(r.rating)}</span>
                </div>
                {r.comment && <p style={styles.reviewComment}>{r.comment}</p>}
                <span style={styles.reviewDate}>
                  {new Date(r.review_date).toLocaleDateString("ar-EG")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", padding: 20 },
  msg: { textAlign: "center", fontSize: 18, padding: 60 },
  container: {
    maxWidth: 1000,
    margin: "0 auto",
    background: "#fff",
    borderRadius: 16,
    display: "flex",
    gap: 32,
    padding: 32,
    boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
    flexWrap: "wrap",
  },
  imageBox: {
    flex: "1 1 320px",
    minHeight: 360,
    background: "#f0ebe3",
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 },
  noImage: { color: "#999", fontSize: 16, alignItems: "center", justifyContent: "center", width: "100%", height: "100%" },
  details: { flex: "1 1 320px" },
  storeLink: {
    color: "#007a3d",
    fontWeight: "bold",
    fontSize: 14,
    textDecoration: "none",
  },
  name: { fontSize: 28, margin: "8px 0" },
  category: { fontSize: 13, color: "#999" },
  ratingSummary: { display: "flex", alignItems: "center", gap: 8, margin: "10px 0" },
  starsGold: { color: "#f5a623", fontSize: 18, letterSpacing: 2 },
  ratingText: { fontSize: 14, color: "#666" },
  price: { fontSize: 30, fontWeight: "bold", color: "#c8102e", margin: "20px 0" },
  descBox: { margin: "16px 0", padding: "16px 0", borderTop: "1px solid #eee" },
  descTitle: { margin: "0 0 8px", fontSize: 16, borderRight: "4px solid #c8102e", paddingRight: 8 },
  descText: { margin: 0, fontSize: 15, color: "#444", lineHeight: 1.8 },
  attrs: {
    borderTop: "1px solid #eee",
    borderBottom: "1px solid #eee",
    padding: "16px 0",
    margin: "16px 0",
  },
  attr: { fontSize: 15, margin: "8px 0" },
  attrLabel: { fontWeight: "bold", color: "#555" },
  button: {
    background: "#1a1a1a",
    color: "#fff",
    border: "none",
    padding: "14px 32px",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 16,
    width: "100%",
    marginTop: 8,
  },
  storeBox: { marginTop: 24, background: "#faf7f2", borderRadius: 10, padding: 16 },
  storeBoxTitle: {
    margin: "0 0 8px",
    fontSize: 16,
    borderRight: "4px solid #007a3d",
    paddingRight: 8,
  },
  storeDesc: { margin: 0, fontSize: 14, color: "#666", lineHeight: 1.6 },
  reviewsContainer: {
    maxWidth: 1000,
    margin: "24px auto 0",
    background: "#fff",
    borderRadius: 16,
    padding: 32,
    boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
  },
  reviewsTitle: {
    fontSize: 24,
    margin: "0 0 24px",
    borderRight: "5px solid #c8102e",
    paddingRight: 12,
  },
  reviewForm: {
    background: "#faf7f2",
    borderRadius: 12,
    padding: 24,
    marginBottom: 28,
  },
  formTitle: { margin: "0 0 14px", fontSize: 17 },
  starsInput: { display: "flex", gap: 6, marginBottom: 14, direction: "ltr", justifyContent: "flex-end" },
  starBtn: { fontSize: 32, cursor: "pointer", transition: "color 0.15s" },
  textarea: {
    width: "100%",
    minHeight: 80,
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    boxSizing: "border-box",
    textAlign: "right",
    fontFamily: "inherit",
    resize: "vertical",
  },
  reviewMsg: {
    padding: 10,
    borderRadius: 8,
    fontSize: 14,
    textAlign: "center",
    marginTop: 12,
  },
  submitBtn: {
    background: "#007a3d",
    color: "#fff",
    border: "none",
    padding: "12px 30px",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 14,
  },
  noReviews: { textAlign: "center", color: "#999", fontSize: 15, padding: 20 },
  reviewsList: { display: "flex", flexDirection: "column", gap: 14 },
  reviewCard: {
    background: "#fff",
    border: "1px solid #f0f0f0",
    borderRadius: 10,
    padding: 16,
  },
  reviewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  reviewUser: { fontWeight: "bold", fontSize: 15, color: "#1a1a1a" },
  reviewComment: { margin: "8px 0", fontSize: 14, color: "#444", lineHeight: 1.7 },
  reviewDate: { fontSize: 12, color: "#aaa" },
};

export default ProductDetails;