import "./Image.css"

export function Image({title}){
    return(
        <>
        <section>
            <div className="image-container">
               <div className="title0"><h1>{title}</h1></div> 
               <img src="/assets/image.png" alt="product" />
            </div>
        </section>
        </>
    )

}