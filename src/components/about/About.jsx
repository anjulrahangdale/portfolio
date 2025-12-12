import React from 'react'
import './about.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import watsaap_image from '../../assets/WhatsApp Image 2025-07-04 at 22.23.19_d6a3b603.jpg'


const About = () => {
  return (
    <div id='about' className='about'>
    <div className='about-title'>
        <h1>About me</h1>
        <img src={theme_pattern} alt=''></img>
    </div>
      <div className='about-section'>
        <div className='about-left'>
            <img src={watsaap_image} alt=''></img>
        </div>
        <div className='about-right'>
            <div className='about-para'>
               <p> i am an experience frontend developer</p>
               <p>I am an experienced frontend developer with a deep passion for crafting engaging and  web applications. I value I am an experienced frontend developer with a deep passion for crafting engaging and  web applications.  </p>
            </div>

          <div className="about-skill">
            <div className="about-skills">  <p>HTML & CSS</p><hr style={{width:"50%"}}/></div>   
            <div className="about-skills">  <p>React js</p><hr style={{width:"70%"}}/> </div>
            <div className="about-skills">  <p>javascript</p><hr style={{width:"60%"}}/></div>
            <div className="about-skills">  <p>Bootstrap</p><hr style={{width:"50%"}}/></div>
          </div>
        </div>
      </div>

      <div className="achievements">
        <div className="a-achivement">
          <h1>2+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="a-achivement">
          <h1>10+</h1>
          <p>PROJECT COMPLETED</p>
        </div>
        <hr />
         <div className="a-achivement">
          <h1>5+</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  )
}

export default About
