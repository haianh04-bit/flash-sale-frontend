import { useEffect, useState } from "react";
import { getProducts, orderFlashSale } from "../api/flashSaleApi";

function FlashSale() {

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleBuy = async (productId) => {
    try {

      const res = await orderFlashSale({
        productId: productId,
        userId: 1,
        quantity: 1
      });

      setMessage(res.data);

      loadProducts();

    } catch (error) {
      setMessage("Đặt hàng thất bại");
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Flash Sale</h1>

      {products.map((product) => (

        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >

          <h3>{product.name}</h3>

          <p>Giá gốc: {product.originalPrice}</p>

          <p>Giá sale: {product.salePrice}</p>

          <p>Số lượng còn: {product.stock}</p>

          <button
            onClick={() => handleBuy(product.id)}
            style={{
              padding: "8px 15px",
              background: "orange",
              border: "none",
              cursor: "pointer"
            }}
          >
            Mua ngay
          </button>

        </div>
      ))}

      {message && (
        <h3 style={{ color: "green" }}>{message}</h3>
      )}

    </div>
  );
}

export default FlashSale;