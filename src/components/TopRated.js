import '../css/main.css'
const TopRated = ({products, setProducts}) => {
    // console.log('products:',products)
    // console.log('products:',setProducts)
    

    return (
        <button onClick={() => {
            const filteredProducts = products.filter(data => data.rating.rate > 4)
            console.log(filteredProducts);
            setProducts(filteredProducts)
        }}>Top Rated Products 🚀</button>
    )
}

export default TopRated;