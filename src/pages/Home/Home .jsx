import Services from "../../components/Services/Services";
import Main from "../../components/Main/Main";
import { useLoaderData } from "react-router-dom";
import { Products } from "../../components/Products/Products";
import { ProductSection } from "../../components/Main/ProductsSection/ProductSection";
import { red } from "@mui/material/colors";
export function Home() {
  const section = useLoaderData();
  

  return (
    <>
      <Main />

      <Services />
      <ProductSection product={section.section3} offer={true} sectionTitle={"Big Discount"} />
      <ProductSection product={section.section1} offer={false} whiteSection={true} sectionTitle={"New Arrivals"} />
      <ProductSection product={section.section2} offer={false} sectionTitle={"Best Sales"} />
    </>
  );
}
