import { Outlet } from "react-router-dom";

const Products = () => {
  return (
    <div>
      <h1 style={{textAlign:"center"}}>Products</h1>
      <p style={{textAlign:"center", color:"rgba(228, 153, 48, 1)"}}>Check out our product selection below:</p>
      <Outlet />
    </div>
  );
};

export default Products;
