'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import MobileMenu from './MobileMenu'

export default function Header() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [activeHash, setActiveHash] = useState('')

  useEffect(() => {
    setMounted(true)
    setActiveHash(window.location.hash)

    const handleHashChange = () => {
      setActiveHash(window.location.hash)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const isActive = (path: string) => mounted && pathname === path

  const closeWindow = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('close window called');
    // document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <header>
      <div className="header-area">
        <div id="sticky-header" className="main-header-area sticky">
          <div className="container-fluid p-0">
            <div className="row align-items-center justify-content-between no-gutters">
              <div className="col-xl-2 col-lg-2">
                <div className="logo-img" onClick={(e) => closeWindow(e)} >
                  <Link href="/">
                    {/* Jeejan & Associates */}
                    <img src="/img/logo4.png" alt="" />
                  </Link>
                </div>
              </div>
              <div className="col-xl-7 col-lg-8">
                <div className="main-menu d-none d-lg-block">
                  <nav>
                    <ul id="navigation">
                      <li className={activeHash === '#home' ? 'active' : ''}>
                        <a href="#home" style={{ color: activeHash === '#home' ? '#f2c64d !important' : '', textDecoration: activeHash === '#home' ? 'underline !important' : '' }}>
                          home
                        </a>
                      </li>
                      <li className={activeHash === '#about' ? 'active' : ''}>
                        <a href="#about" style={{ color: activeHash === '#about' ? '#f2c64d !important' : '', textDecoration: activeHash === '#about' ? 'underline !important' : '' }}>
                          About Us
                        </a>
                      </li>
                      <li className={activeHash === '#practice' ? 'active' : ''}>
                        <a href="#practice" style={{ color: activeHash === '#practice' ? '#f2c64d !important' : '', textDecoration: activeHash === '#practice' ? 'underline !important' : '' }}>
                          Practice Area
                        </a>
                      </li>
                      <li className={activeHash === '#contact' ? 'active' : ''}>
                        <a href="#contact" style={{ color: activeHash === '#contact' ? '#f2c64d !important' : '', textDecoration: activeHash === '#contact' ? 'underline !important' : '' }}>
                          Contact Us
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
              <div className="col-xl-3 col-lg-2 d-none d-lg-block">
                <div className="social_media_links">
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
              <div className="col-12">
                {/* <div className="mobile_menu d-block d-lg-none"></div> */}
                <MobileMenu />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}