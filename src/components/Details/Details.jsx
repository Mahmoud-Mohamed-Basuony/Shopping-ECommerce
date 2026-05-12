import StarIcon from "@mui/icons-material/Star";
import "./Details.css"

export function Details({ product }) {
  return (
    <>
      <section>
        <div className="container" >
          <div className="first-details">
            <div className="image-details">
              <img src={product.images[0]} alt="" />
            </div>
            <div className="content">
                
              <h2>{product.title}</h2>
              <div className="rate">
                <div>
                    <StarIcon className="icon" />
                <StarIcon className="icon" />
                <StarIcon className="icon" />
                <StarIcon className="icon" />
                <StarIcon className="icon" />
                </div>
                <h4>{product.rating} rating</h4>
              </div>
              <div className="price">
                <h2>$ {product.price}</h2>
                <h4>category: {product.category}</h4>
              </div>
               <p>{product.description}</p>
              <input type="number" name="" id="" defaultValue={1}  />
              <button type="submit">Add To Cart</button>
            </div>
          </div>
          <div className="description">

          </div>
        </div>
      </section>
    </>
  );
}
