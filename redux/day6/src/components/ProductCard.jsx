function ProductCard({ product }) {
  return (
    <div
      style={{
        width: "260px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        overflow: "hidden",
        margin: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
      }}
    >
      {/* Image */}
      <img
        src={product?.images[0]}
        alt={product?.title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
        }}
      />

      {/* Content */}
      <div style={{ padding: "12px" }}>
        <h3 style={{ fontSize: "16px" }}>{product.title}</h3>

        <p style={{ fontSize: "13px", color: "#555" }}>
          {product.description.slice(0, 60)}...
        </p>

        <span
          style={{
            background: "#f0f0f0",
            padding: "4px 8px",
            borderRadius: "6px",
            fontSize: "12px",
          }}
        >
          {product.category}
        </span>

        <h4 style={{ color: "green", marginTop: "8px" }}>${product.price}</h4>

        <button
          style={{
            width: "100%",
            padding: "8px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            marginTop: "8px",
            cursor: "pointer",
          }}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
export default ProductCard;
