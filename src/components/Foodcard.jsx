import React from 'react'
import foods from "../data"
import "./foodcard.css"

const Foodcard = ({item}) => {
  return (
    <div className='food-card'>
        <img src={item.image} alt={item.name} />

        <h3>{item.name}</h3>
        <p>₹{item.price}</p>

        <button>Add to cart</button>
    </div>
  )
}

export default Foodcard
