import { colors } from "@mui/material";
import "./Products.css";
import StarIcon from "@mui/icons-material/Star";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import ControlPointIcon from "@mui/icons-material/ControlPoint";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router-dom";

import { useDispatch } from "react-redux";
import { addCart } from "../../redux/action";


export function Products({ product, offer }) {
//   console.log(product, offer);

const dispatch = useDispatch();

const addProduct = (product) => {
    dispatch(addCart(product)); 
  };

  return (
    <>
      <div className="product-card">
        <Link to={`/product/${product.id}`}>
        <div className="product-image">
          <img src={product.thumbnail} alt="" />
          <span className="offer" style={{ opacity: offer ? 1 : 0 }}>
            {product.discountPercentage}%Off
          </span>
        </div>
        </Link>
        <div className="product-content">
          <Link to={`/product/${product.id}`}>
          <h3 className="title">{product.title}</h3>
          </Link>
          <StarIcon className="icon" />
          <StarIcon className="icon" />
          <StarIcon className="icon" />
          <StarIcon className="icon" />
          <StarIcon className="icon" />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3 className="price">${product.price}</h3>
            <AddIcon className="add-icon" 
              onClick={() => addProduct(product)} 
              style={{ cursor: "pointer" }} />
          </div>
        </div>
      </div>
    </>
  );
}
