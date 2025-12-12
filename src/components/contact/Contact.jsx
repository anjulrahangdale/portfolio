import React, { useState } from 'react';
import './contact.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import main_icon from '../../assets/mail_icon.svg';
import location_icon from '../../assets/location_icon.svg';
import call_icon from '../../assets/call_icon.svg';

const Contact = () => {
  const [result, setResult] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult('Sending...');

    const formData = new FormData(event.target);
    formData.append('access_key', '27d00eac-790d-4ad8-a5d1-53ab8d9a4614');

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: json,
      });

      const res = await response.json();

      if (res.success) {
        alert('✅ Form submitted successfully!');
        event.target.reset();
      } else {
        setResult(`❌ Error: ${res.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
      setResult('❌ Network error. Please try again.');
    }
  };

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>get in touch</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>let's talk</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur non deserunt magnam repellendus
            distinctio. Error maiores autem repellendus ipsum a!
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={main_icon} alt="" />
              <p>anjulrahangdale@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" />
              <p>7666912263</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" />
              <p>Nagpur, Maharashtra, India</p>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="contact-right">
          <label htmlFor="name">your name</label>
          <input type="text" id="name" name="name" placeholder="enter your name" required />

          <label htmlFor="email">your email</label>
          <input type="email" id="email" name="email" placeholder="enter your email" required />

          <label htmlFor="message">write your message here</label>
          <textarea name="message" id="message" rows="8" placeholder="enter your message" required></textarea>

          <button type="submit" className="contact-submit">
            submit now
          </button>
          <p className="form-result">{result}</p>
        </form>
      </div>
    </div>
  );
};

export default Contact;
