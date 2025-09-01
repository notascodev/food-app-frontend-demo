import React from 'react'
import TopRated from '../TopRated'
import Search from '../Search'
import ProductContainer from '../ProductContainer'
import mensProducts from '../../utils/men'

const Men = () => {
  return (
    <div>
      <TopRated/>
      <Search/>
      <ProductContainer products={mensProducts} />
    </div>
  )
}

export default Men