'use client'

import { useState } from 'react'

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <>
      {/* Hamburger Button */}
      <button
        className="mobile-menu-btn d-block d-lg-none"
        onClick={toggleMenu}
        style={{
          position: 'fixed',
          top: '5px',
          right: '20px',
          background: 'none',
          border: 'none',
          fontSize: '24px',
          color: '#fff',
          cursor: 'pointer',
          zIndex: 1001
        }}
      >
        <i className="fa fa-bars"></i>
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div
          className="drawer-overlay"
          onClick={closeMenu}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 999
          }}
        />
      )}

      {/* Drawer Menu */}
      <div
        className={`drawer-menu ${isOpen ? 'open' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          right: isOpen ? 0 : '-300px',
          width: '300px',
          height: '100%',
          backgroundColor: '#fff',
          zIndex: 1000,
          transition: 'right 0.3s ease',
          boxShadow: '-2px 0 5px rgba(0,0,0,0.1)'
        }}
      >
        <div style={{ padding: '20px', backgroundColor: '#fff' }}>
          <button
            onClick={closeMenu}
            style={{
              float: 'right',
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer'
            }}
          >
            <i className="fa fa-times"></i>
          </button>
          <div style={{ clear: 'both', marginTop: '40px', height: '100vh' }}>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '20px' }}>
                <a href="#home" onClick={closeMenu} style={{ textDecoration: 'none',  fontSize: '18px' }}>
                  Home
                </a>
              </li>
              <li style={{ marginBottom: '20px' }}>
                <a href="#about" onClick={closeMenu} style={{ textDecoration: 'none',  fontSize: '18px' }}>
                  About Us
                </a>
              </li>
              <li style={{ marginBottom: '20px' }}>
                <a href="#practice" onClick={closeMenu} style={{ textDecoration: 'none',  fontSize: '18px' }}>
                  Practice Area
                </a>
              </li>
              <li style={{ marginBottom: '20px' }}>
                <a href="#appointments" onClick={closeMenu} style={{ textDecoration: 'none',  fontSize: '18px' }}>
                  Appointments
                </a>
              </li>
              <li style={{ marginBottom: '20px' }}>
                <a href="#contact" onClick={closeMenu} style={{ textDecoration: 'none',  fontSize: '18px' }}>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}