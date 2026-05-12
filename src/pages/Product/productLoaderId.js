import { api } from "../../api"
export async function productLoaderId({ params }) {
    const res = await api.get(`/products/${params.id}`)
    const product = await api.get("/products?limit=194")

    const productCategory = res.data.category
    return {
        item: res.data,
        allItem: product.data.products.filter((x) => x.category === productCategory)
    }
}