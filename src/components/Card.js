const Card = (product) => {
    const {image,title,price} = product.product
    return (
        <div className="productCard">
            <img src={image} />
            <h2>{title}</h2>
            <p>₹ {price}</p>
        </div>
    )
}

export default Card