import "./Header.css";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import DensitySmallIcon from "@mui/icons-material/DensitySmall";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useState } from "react";
import { Link } from "react-router-dom";

import { useSelector } from "react-redux";

function Header() {
  const [ShowMenuIcon, SetShowMenuIcon] = useState(false);

  const state = useSelector((state) => state.handleCart);

  return (
    <>
      <header className="header">
        <div className="container">
          <nav className="navber">
            <div className="logo">
              <ShoppingBagIcon style={{ color: "#0f3460" }} />
              <h2 style={{ display: "inline", color: "#081a2f" }}>OUR STORE</h2>
            </div>

            <ul
              className="list"
              style={{ display: ShowMenuIcon ? "flex" : "none" }}
            >
              <Link to={"/"}>
                <li>Home</li>
              </Link>
               <Link to={"shop/"}>
               <li>Shop</li>
               </Link>
              <Link to={"cart/"}>
               <li>Cart</li>
              </Link>
             
            </ul>
            <div style={{ display: "flex", gap: "30px" }}>
              <div className="mobail">
                 <Link to={"cart/"}>
                   <ShoppingCartIcon />
                 </Link>
               
                <span className="number">{state.length}</span>
              </div>
              <button
                className="menuIcon"
                style={{ border: "0", background: "white", cursor: "pointer" }}
                onClick={() => {
                  SetShowMenuIcon(!ShowMenuIcon);
                }}
              >
                <DensitySmallIcon />
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
export default Header;
