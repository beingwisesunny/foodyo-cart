import React from 'react'
import { FaPizzaSlice,FaHamburger,FaIceCream,FaGlassWhiskey } from 'react-icons/fa'
import { GiFrenchFries, GiFrenchHorn } from 'react-icons/gi'
import { BiCategory } from 'react-icons/bi'
import "./category.css"

const Category = () => {
  return (
    <div className='category'>
        <button><BiCategory/>All</button>
        <button><FaPizzaSlice/>Pizza</button>
        <button><FaHamburger/>Burger</button>
        <button><GiFrenchFries/> Fries</button>
        <button><FaGlassWhiskey/> Drinks</button>
        <button><FaIceCream/> Dessert</button>
      
    </div>
  )
}

export default Category
