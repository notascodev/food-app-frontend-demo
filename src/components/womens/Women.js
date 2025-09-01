import React from 'react'
import TopRated from '../TopRated'
import Search from '../Search'
import ProductContainer from '../ProductContainer'
import womenProducts from '../../utils/women'

const Women = () => {

  return (
    <div>
      <TopRated/>
      <Search/>
      <ProductContainer products={womenProducts} />
    </div>
  )
}

export default Women