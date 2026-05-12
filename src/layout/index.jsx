import { Outlet } from "react-router-dom";
import  Header  from "../components/Header/Header.jsx";
import  Footer  from "../components/Footer/Footer"
// import { productLoader } from "../pages/Home/productLoader.js"
import { useLoaderData } from "react-router-dom";

export function Layout(){
    const allProducts = useLoaderData()
    return(
        <>
        <Header/>
            <main>
                <Outlet context={allProducts}/>
            </main>
        <Footer/>
        </>
    )
}