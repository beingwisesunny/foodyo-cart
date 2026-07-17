import React from 'react'
import foods from "../data"
import FoodCard from "./Foodcard"
import "./foodlist.css"

function FoodList({search}) {

    const filterFood= foods.filter((item)=>
    item.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className='food-list'>
        {filterFood.map((item)=>(
            <FoodCard key={item.id}item={item}/>
        ))}
      
    </div>
  )
}

export default FoodList
