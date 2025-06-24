'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()
  
  const isActive = (path: string) => pathname === path

  return (
    <header>
      <div className="header-area">
        <div id="sticky-header" className="main-header-area">
          <div className="container-fluid p-0">
            <div className="row align-items-center justify-content-between no-gutters">
              <div className="col-xl-2 col-lg-2">
                <div className="logo-img">
                  <Link href="/">
                    <img src="/img/logo.png" alt="" />
                  </Link>
                </div>
              </div>
              <div className="col-xl-7 col-lg-8">
                <div className="main-menu d-none d-lg-block">
                  <nav>
                    <ul id="navigation">
                      <li>
                        <Link href="/" className={isActive('/') ? 'active' : ''}>
                          home
                        </Link>
                      </li>
                      <li>
                        <Link href="/about" className={isActive('/about') ? 'active' : ''}>
                          About
                        </Link>
                      </li>
                      <li>
                        <Link href="/practice" className={isActive('/practice') ? 'active' : ''}>
                          Practice Area
                        </Link>
                      </li>
                      <li>
                        <a href="#">
                          blog <i className="ti-angle-down"></i>
                        </a>
                        <ul className="submenu">
                          <li>
                            <Link href="/blog">blog</Link>
                          </li>
                          <li>
                            <Link href="/single-blog">single-blog</Link>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <a href="#">
                          pages <i className="ti-angle-down"></i>
                        </a>
                        <ul className="submenu">
                          <li>
                            <Link href="/elements">elements</Link>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>
                          Contact
                        </Link>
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
                <div className="mobile_menu d-block d-lg-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}