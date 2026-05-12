import { Image } from "../../components/Image/Image"
import { useOutletContext } from "react-router-dom"
import { Filter } from "../../components/Filter/Filter"

export function Shop (){
    const allProduct = useOutletContext()
    console.log(allProduct)
    return(
        <>
        <Image title={"products"}/>
        <Filter products={allProduct}/>
        
        </>
    )
}