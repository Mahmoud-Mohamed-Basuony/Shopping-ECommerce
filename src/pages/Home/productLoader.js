import { api } from "../../api"
import { Product } from "../Product/Product"

export async function productLoader() {
    try {
        const res = await api.get("/products?limit=194")

        const allProducts = res.data.products

        // return allProducts
        // const x =allProducts
        // .map((item)=> item.category )
        // return [...new Set(x)]

        return {
            section1: allProducts.filter(p => p.category === "beauty" || p.category === "fragrances"
                || p.category === "furniture" || p.category === "groceries" || p.category === "home-decoration"
                || p.category === "kitchen-accessories" || p.category === "laptops" || p.category === "mens-shirts"),

            section2: allProducts.filter(p => p.category === "mens-shoes" || p.category === "mens-watches"
                || p.category === "mobile-accessories" || p.category === "motorcycle" || p.category === "skin-care"
                || p.category === "smartphones" || p.category === "sports-accessories" || p.category === "sunglasses"),

            section3: allProducts.filter(p => p.category === "tablets" || p.category === "tops"
                || p.category === "vehicle" || p.category === "womens-bags" || p.category === "womens-dresses"
                || p.category === "womens-jewellery" || p.category === "womens-shoes" || p.category === "womens-watches"),
                
                product: allProducts
        }

    }
    catch (error) {
        console.error("Error fetching products:", error)
        throw new Error("لم نتمكن من جلب المنتجات، تأكد من اتصالك.");
    }


}