'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Footer() {
  const [currentYear, setCurrentYear] = useState('')

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString())
  }, [])
  return (
    <footer className="footer">
      <div className="footer_top">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-md-6 col-lg-3">
              <div className="footer_widget">
                <div className="footer_logo">
                  <Link href="/">
                    <img src="/img/logo4.png" alt="" />
                  </Link>
                </div>
                <p className="footer_text">
                  Thundathil House, Rail Nagar, Vyttila.P.O, Kochi, Kerala, India <br />
                  +91-9895060434 <br />
                  +91-8891006933 <br />
                  <a className="domain" href="#">
                    jeejanin@gmail.com
                  </a>
                </p>
                <div className="socail_links">
                  <ul>
                    <li>
                      <a href="#">
                        <i className="fa fa-facebook"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-instagram"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-md-6 col-lg-2">
              <div className="footer_widget">
                <h3 className="footer_title">Practice Area</h3>
                <ul>
                  <li>
                    <a href="#">Business law</a>
                  </li>
                  <li>
                    <a href="#">Finance law</a>
                  </li>
                  <li>
                    <a href="#">Education law</a>
                  </li>
                  <li>
                    <a href="#">Family law</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-2 col-md-6 col-lg-2">
              <div className="footer_widget">
                <h3 className="footer_title">Useful Links</h3>
                <ul>
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                  <li>
                    <Link href="/blog">Blog</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-4 col-md-6 col-lg-4">
              <div className="footer_widget">
                {/* <h3 className="footer_title">Call</h3> */}
                <a
                  style={{ textDecoration: 'none' }}
                  href="tel:9999999999"
                  title="Call Now for Legal Consultation"
                >
                  <button
                    style={{
                      backgroundColor: '#28a745',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#fff',
                      padding: '12px 24px',
                      fontSize: '20px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                      transition: 'background-color 0.3s ease',
                    }}
                    onMouseOver={e => (e.target.style.backgroundColor = '#218838')}
                    onMouseOut={e => (e.target.style.backgroundColor = '#28a745')}
                  >
                    📞 Call Us Now
                  </button>
                </a>

                <p className="newsletter_text">Your concerns matter. Leave us a message, and our legal team will reach out as soon as possible.</p>

                <a
                  href="https://wa.me/919999999999" // Replace with your actual number
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat with us on WhatsApp"
                  style={{ textDecoration: 'none' }}
                >
                  <button
                    style={{
                      backgroundColor: '#25D366',
                      border: 'none',
                      borderRadius: '12px',
                      color: 'white',
                      padding: '12px 24px',
                      fontSize: '20px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                      transition: 'background-color 0.3s ease',
                    }}
                    onMouseOver={e => (e.target.style.backgroundColor = '#1DA851')}
                    onMouseOut={e => (e.target.style.backgroundColor = '#25D366')}
                  >
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                      alt="WhatsApp"
                      style={{ width: '24px', height: '24px' }}
                    />
                    Chat on WhatsApp
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a
        href="https://api.whatsapp.com/send?phone=+989898998989&text=Hello."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-sticky"
      >
        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
          <path className="whatsapp-icon" d="M25.1,49.2c-4.4,0-8.4-1.1-12-3.2L0.5,49.5L4,37.2c-2.1-3.6-3.3-7.8-3.3-12.3c0-13.5,10.9-24.4,24.4-24.4
	c13.5,0,24.4,10.9,24.4,24.4C49.5,38.3,38.6,49.2,25.1,49.2z M25.1,4.5c-11.2,0-20.3,9.1-20.3,20.3c0,4.2,1.3,8.2,3.5,11.4l-2.2,7.8
	l7.9-2.2c3.2,2.1,7,3.3,11.1,3.3c11.2,0,20.3-9.1,20.3-20.3S36.3,4.5,25.1,4.5z M32.8,36.3c-2.7,0.2-7.9-0.9-12.2-4.7
	c-3.1-2.7-7.8-7.9-7.8-12.1c0-2,0.5-4,2.6-5.7c0,0,2.3-1.4,3.2,0.4c0.8,1.8,2,4.9,2,4.9s0.4,0.9-0.3,1.8c-0.7,0.9-1.6,2-1.6,2
	s1.2,5,9.6,8.3c2.5-2.9,2.5-2.9,2.5-2.9s0.2-0.7,1.4-0.1c1.2,0.5,5,2.4,5,2.4S37.9,35.4,32.8,36.3z" />
        </svg>
      </a>

      <div className="copy-right_text">
        <div className="container">
          <div className="footer_border"></div>
          <div className="row">
            <div className="col-xl-12">
              <p className="copy_right text-center">
                Copyright &copy; {currentYear} All rights
                reserved  by <a href="https://colorlib.com" target="_blank">
                  PadinjaT.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}