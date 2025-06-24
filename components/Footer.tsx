import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer_top">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-md-6 col-lg-3">
              <div className="footer_widget">
                <div className="footer_logo">
                  <Link href="/">
                    <img src="/img/logo.png" alt="" />
                  </Link>
                </div>
                <p className="footer_text">
                  200, A-block, Green road, USA <br />
                  +10 367 267 2678 <br />
                  <a className="domain" href="#">
                    lawyer@contact.com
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
                <h3 className="footer_title">Subscribe</h3>
                <form action="#" className="newsletter_form">
                  <input type="text" placeholder="Enter your mail" />
                  <button type="submit">Sign Up</button>
                </form>
                <p className="newsletter_text">Subscribe newsletter to get updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copy-right_text">
        <div className="container">
          <div className="footer_border"></div>
          <div className="row">
            <div className="col-xl-12">
              <p className="copy_right text-center">
                Copyright &copy;
                <script>document.write(new Date().getFullYear());</script> All rights
                reserved | This template is made with{' '}
                <i className="fa fa-heart-o" aria-hidden="true"></i> by{' '}
                <a href="https://colorlib.com" target="_blank">
                  Colorlib
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}