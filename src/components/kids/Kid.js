import React from 'react'
import TopRated from '../TopRated'
import Search from '../Search'
import ProductContainer from '../ProductContainer'
import kidsProducts from '../../utils/kid'

const Kid = () => {
  return (
    <div>
      <TopRated/>
      <Search/>
      <ProductContainer products={kidsProducts} />
    </div>
  )
}

export default Kid