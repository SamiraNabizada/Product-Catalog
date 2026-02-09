import { Link } from "react-router-dom";
import { products } from "../data/products";

const ProductList = () => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "15px" ,backgroundColor:"white",textAlign:"center" }}>
      {products.map(product => (
        <div key={product.id} style={{ border: "2px solid #ccc", padding: "10px" }}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>
          <Link style={{color:"#0077b6" ,}} to={`/products/${product.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
