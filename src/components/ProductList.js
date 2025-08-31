import React from 'react'
import List from '../components/List.json'
import { Button } from '@mui/material'

const ProductList = () => {
  return (
    <div>
       <ul>
            {List.map((product)=>
            (
              <li key={product.order_id}>
                {product.order_id}
                
                {product.item_name}
              </li>
              
            ))}

       </ul>
   
    </div>
  )
}

export default ProductList
