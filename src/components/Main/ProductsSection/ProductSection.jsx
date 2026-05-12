import { Products } from "../../Products/Products";
import { useState } from "react";
import "./ProductSection.css";

export function ProductSection({ product, offer, whiteSection, sectionTitle }) {
  const [page, setPage] = useState(1);
  const allpageNumber = Math.ceil(product.length / 9);
  console.log(allpageNumber);
  const lastIndexOf = page * 9;
  const fristIndexOf = page * 9 - 9;
  const currentProducts = product.slice(fristIndexOf, lastIndexOf);

  return (
    <>
      <section
        style={{
          backgroundColor: whiteSection ? "while" : "#f5f9fc",
          padding: " 30px  0px",
        }}
      >
        <h1 style={{ textAlign: "center" }}>{sectionTitle}</h1>
        <div
          style={{
            width: "70%",
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr)",
            gap: "20px",
            marginTop: "40px ",
          }}
        >
          {currentProducts.map((item) => {
            return <Products product={item} offer={offer} />;
          })}
        </div>
        {/* زرار التحكم في الصفحات */}
        <div className="pagination-wrapper">
          <button
            className="page-btn"
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
          >
            ‹ previous
          </button>

          <div className="page-numbers">
            <span className="current-page">{page}</span>
            <span className="separator">from</span>
            <span className="total-pages">{allpageNumber}</span>
          </div>

          <button
            className="page-btn"
            disabled={page === allpageNumber}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next ›
          </button>
        </div>
      </section>
    </>
  );
}
