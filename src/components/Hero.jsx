import React from 'react'
import "./Hero.css"

const Hero = () => {
  return (
    <section className='hero'>
        <div className='hero-text'>
            <h1>Delicious Food, Delivered Fast</h1>
            <p>Order your favorite meals anytime, anywhere.</p>
            <button>Order Now</button>
        </div>

        <div className='hero-imgg'>
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700" alt="Pizza" />

        </div>
    </section>

  )
}

export default Hero
