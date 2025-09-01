import { useState, useEffect } from 'react'
import ProductContainer from './ProductContainer'
import Search from './Search'
import TopRated from './TopRated'
import productData from "../utils/product"

const Main = () => {
    const [products, setProducts] = useState(productData)
    useEffect(() => {
        
        async function fetchData() {
            const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.99740&lng=79.00110&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
        const jsonData = await data.json()
        console.log('inside use effect')
        console.log(jsonData)
        }
        fetchData();
    },[])


    console.log('Body Rendered')
    return(
       <>
       <TopRated  products={products} setProducts={setProducts}/>
       <Search/>
       <ProductContainer products={products}/>
       
       </>
    )
}

export default Main