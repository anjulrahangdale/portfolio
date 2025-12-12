import React from 'react'
import './footer.css'
import footer_logo from '../../assets/footer_logo.svg'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
     <div className="fotter-top">
        <div className="footer-top-left">
            <h1>ANJUL</h1>
            <p> i am frontend developer consectetur adipisicing elit. Dolor tempora debitis saepe adipisci laboriosam sint corporis deserunt porro exercitationem recusandae.</p>
        </div>
        <div className="footer-top-right">
            <div className="footer-email-input">
                <img src={user_icon} alt="" />
                <input type="email" placeholder='enter your email' />
            </div>

            <div className="footer-subscribe">subscribe</div>
        </div>
     </div>
     <hr />

      <div className="footer-bottom">
        <div className="footer-bottom-left">
            &copy; 2025 anjul rahangdale. all rights are reserved
        </div>

        <div className="footer-bottom-right">
           <p>trem of services</p>
           <p>privecy policy</p>
           <p>connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
