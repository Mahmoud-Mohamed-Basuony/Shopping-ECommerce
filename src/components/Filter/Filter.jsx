import { useState, useEffect } from "react";
import { Products } from "../Products/Products";
import "./Filter.css"

export function Filter({ products }) {
  const [allProducts, setAllProducts] = useState(products.product);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([
    ...new Set(
      products.product.map((item) => {
        return item.category;
      }),
    ),
  ]);
  const [select, setSelect] = useState("mens-shoes");

  useEffect(() => {
    const filterData = allProducts.filter((item) => item.category === select );
    setFilterProducts(filterData);
  }, [select]);

  console.log(filterProducts);

  return (
    <>
    <div className="filter-wrapper">
      <select
      className="modern-select"
        name=""
        id=""
        value={select}
        onChange={(e) => setSelect(e.target.value)}
      >
        {/* <option value="All">Filter By Category</option> */}
        {category.map((item) => {
          return <option key={item}>{item}</option>;
        })}
      </select>
             </div>
      <div
        style={{
          width: "70%",
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr)",
            gap: "20px",
            padding:"50px 0"
        }}
      >
        {filterProducts.map((item) => {
          return <Products product={item} />;
        })}
      </div>
    </>
  );
}
