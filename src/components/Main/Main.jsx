 import { useState, useEffect } from "react";

 import "./Main.css"
 
// import myImage1 from "/public/assets/download1.png";
// import myImage2 from "/public/assets/download2.png";
// import myImage3 from "/public/assets/download3.png";
const prodactOffer =[{
    id:1,
    image :"/assets/download1.png",
    title :"50% Off For Your First Shopping",
    disc :"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis consequat eu, quam etiam at quis ut convallis."
 },
{
    id:2,
    image :"/assets/download2.png",
    title :"50% Off For Your First Shopping",
    disc :"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis consequat eu, quam etiam at quis ut convallis."
 },
 {
    id:3,
    image :"/assets/download3.png",
    title :"50% Off For Your First Shopping",
    disc :"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis consequat eu, quam etiam at quis ut convallis."
 },
 {
    id:4,
    image :"/assets/download1.png",
    title :"50% Off For Your First Shopping",
    disc :"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis consequat eu, quam etiam at quis ut convallis."
 }
]
 

function Main (){
    const [index, setIndex] = useState(0)

    useEffect(()=>{
         const timer =setInterval(()=>{
      setIndex((curentIndex)=>{
       return curentIndex === prodactOffer.length-1 ? 0 : curentIndex + 1

      })
    },3000)
    return () => clearInterval(timer);
} ,[])
    return(
        <>
         <main className="main-section">
             <div className="container">
                <div className="pearent">
           {prodactOffer.map((ListItem) => {
                return(
                <div className={`card ${index === 0 ? "card-reset" : "card"}`} style={{transform : `translateX(${-index * 100}%)`}}  key={ListItem.id}>
                    <div className="content">
                      <h1>{ListItem.title}</h1>
                      <p>{ListItem.disc}</p>
                    </div>
                    <div className="image">
                       <img src={ListItem.image} alt="" />
                    </div>
                </div>
                )
               
            }   )} 
            </div>
           </div>
            
         </main>
        </>
    )
}

export default  Main ;