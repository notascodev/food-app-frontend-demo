import React from 'react'
import Card from './Card'
import "../css/main.css"

const ProductContainer = ({products}) => {
  
  return (
         <div className="prodContainer">
            {
                products.map(products => <Card key={products.id} product={products} />)
            }

        </div>
  )
}

export default ProductContainer