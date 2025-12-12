import React from 'react'
import './hero.css'
import watsaap_image from '../../assets/WhatsApp Image 2025-07-04 at 22.23.19_d6a3b603.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={watsaap_image} alt=''></img>
      <h1><span>i'm Anjul Rahangdale ,</span>  frontend developer based in india.</h1>
      <p> i am a frontend developer from maharashtra, india with 2 years of experience</p>
      <div className='hero-action'>
        <div className='hero-connect'><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
        <div className='hero-resume'>My resume</div>
      </div>
    </div>
  )
}

export default Hero
