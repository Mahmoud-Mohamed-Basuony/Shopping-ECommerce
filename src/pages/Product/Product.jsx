import { useLoaderData } from "react-router-dom"
import { Products } from "../../components/Products/Products"
import { Image } from "../../components/Image/Image"
import { Details } from "../../components/Details/Details"
import { useEffect } from "react"

export function Product(){
    const data = useLoaderData()
    console.log(data)
    useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  }, []);
    return(
        <>
        <Image title={data.item.title}/>
          
          <Details product={data.item}/>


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
             {data.allItem.map((item)=><Products product={item}/>  ) }
        </div>
       
        </>
    )
}