import burger from "./assets/Burger.jpg"
import pizza from "./assets/Pizza.jpg"
import cake from "./assets/Cake.jpg"
import drink from "./assets/Drink.jpg"
import fries from "./assets/Fries.jpg"
import icecream from "./assets/Icecream.jpg"

const foods =[
    {
        id:1,
        name: "Cheese Burger",
        price: 89,
        image: burger,
        category: "Burger",
    },
     {
        id:2,
        name: "Veg Pizza",
        price: 249,
        image: pizza,
        category: "Pizza",
    },
     {
        id:3,
        name: "French Fries",
        price: 79,
        image: fries,
        category: "Fries",
    },
     {
        id:4,
        name: "Cold Drink",
        price: 59,
        image: drink,
        category: "Drinks",
    },
     {
        id:5,
        name: "Chocolate Cake",
        price: 149,
        image: cake,
        category: "Dessert",
    },
     {
        id:6,
        name: "Ice Cream",
        price: 129,
        image: icecream,
        category: "Icecream",
    },

];
export default foods;