import React from "react"
import ReactDOM from "react-dom/client"
import  "./css/header.css"
import  "./css/main.css"
import  "./css/footer.css"
import Header from "./components/Header"
import Main from "./components/Main"
import Footer from "./components/Footer"
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom"
import Men from "./components/mens/Men"
import Women from "./components/womens/Women"
import Kid from "./components/kids/Kid"



// const Main = () => {
//     return(
//        <>
//         <Search/>
        {/* <ProductCard/> */}
        //  <ProductCard prodImg={prodObj.image} prodTitle={prodObj.title} prodPrice={prodObj.price} /> 
//         {/* <ProductCard product={prodObj} /> */}
//         <div className="prodContainer">
//             {
//                 productData.map(products => <ProductCard key={products.id} product={products} />)
//             }
//         </div>
//        </>
//     )
// }


// const prodObj = {
//     'id':1,
//     'title':'Shirt',
//     'price':450,
//     'image':'https://cottonfolk.in/cdn/shop/files/Men_sSkyBluePinstripeShirt.jpg?v=1732273329&width=800'
// }




// const Card = (props) => {
//     console.log('product:',props.product)
//     const {image,title,price} = props.product
//     return (
//         <div className="productCard">
//             <img src={image}/>
//             <h2>{title}</h2>
//             <p>₹ {price}</p>
//         </div>
//     )
// }





// const WholeApp = () =>{
//     return(
//         <>
//             {/* <Header/> */}
//             <Card product={prodObj} />
//             {/* <Footer/> */}
//         </>
//     )
// }




const App = () =>{
    const {id} = useParams()
    console.log(id)
    return(

        <BrowserRouter>
            <Header/>
            <Routes>
                <Route path='/' element={<Main/>} />
                <Route path="/men" element={<Men/>}  />
                <Route path="/women" element={<Women/>}  />
                <Route path="/kid" element={<Kid/>}  />
            </Routes>
            <Footer/>
        </BrowserRouter>
        
    )
}




const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(<App/>)