import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lawyer - About',
}

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <div className="slider_area">
        <div className="slider_area_inner slider_area_inner2 slider_bg_2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-7">
                <div className="single_slider">
                  <div className="slider_text">
                    <h3>
                      Leading Polish <br />
                      Lawyer in your city
                    </h3>
                    <p className="name">- Robert</p>
                    <a href="#" className="boxed-btn4">
                      Make an Appointment
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="about_area">
        <div className="opacity_icon d-none d-lg-block">
          <i className="flaticon-balance"></i>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-xl-6 col-md-6">
              <div className="single_about_info text-center">
                <div className="about_thumb">
                  <img src="/img/about/1.png" alt="" />
                </div>
                <h3>
                  Finest And Strongest Law <br />
                  Firm Win The World
                </h3>
                <p>
                  There are many variations of passages of Lorem Ipsum <br /> available, but
                  the majority have suffered alteration in <br /> some form, by injected
                  humour, or randomised words <br /> which don't look even slightly
                  believable.
                </p>
                <div className="signature">
                  <img src="/img/about/signature.png" alt="" />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-md-6">
              <div className="single_about_info text-center">
                <div className="about_thumb">
                  <div className="image_hover">
                    <div className="hover_inner">
                      <h2>93%</h2>
                      <span>Success Case</span>
                    </div>
                  </div>
                </div>
                <h3>About Lawyer Justice</h3>
                <p>
                  There are many variations of passages of Lorem Ipsum <br /> available, but
                  the majority have suffered alteration in <br /> some form, by injected
                  humour, or randomised words <br /> which don't look even slightly
                  believable.
                </p>
                <div className="total_cases">
                  <div className="single_cases">
                    <h4>879</h4>
                    <p>Total Cases</p>
                  </div>
                  <div className="single_cases">
                    <h4>787</h4>
                    <p>Case Won</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lawyers Section */}
      <div className="our_loyers">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="section_title text-center mb-60">
                <h3>Our Lawyers</h3>
                <p>
                  Many variations of passages of Lorem Ipsum available, but the majority
                  have <br /> suffered alteration in some.
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-4 col-md-6 col-lg-4">
              <div className="single_loyers text-center">
                <div className="thumb">
                  <img src="/img/lawyers/1.png" alt="" />
                </div>
                <h3>Henry Miller</h3>
                <span>Family Lawyer</span>
                <div className="social_links">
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
            <div className="col-xl-4 col-md-6 col-lg-4">
              <div className="single_loyers text-center">
                <div className="thumb">
                  <img src="/img/lawyers/2.png" alt="" />
                </div>
                <h3>Jon Anderson</h3>
                <span>Consumer Lawyer</span>
                <div className="social_links">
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
            <div className="col-xl-4 col-md-6 col-lg-4">
              <div className="single_loyers text-center">
                <div className="thumb">
                  <img src="/img/lawyers/3.png" alt="" />
                </div>
                <h3>Jaky Nadan</h3>
                <span>Criminal Lawyer</span>
                <div className="social_links">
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
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="testmonial_area testmonial_bg_1 overlay2">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="testmonial_active owl-carousel">
                <div className="single_testmonial text-center">
                  <i className="flaticon-straight-quotes"></i>
                  <p>
                    There are many variations of passages of Lorem Ipsum available, but the{' '}
                    <br /> majority have suffered alteration in some form, by injected
                    humour, or <br /> randomised words which don't look even slightly
                    believable.
                  </p>
                  <div className="author_info d-flex justify-content-center align-items-center">
                    <div className="thumb">
                      <img src="/img/testmonial/smaill_thumb.png" alt="" />
                    </div>
                    <span>- Millan Mirza</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment */}
      <div className="appointment_area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-5 col-md-6 col-lg-6">
              <div className="appiontment_thumb d-none d-lg-block">
                <img src="/img/appointment/1.png" alt="" />
              </div>
            </div>
            <div className="col-xl-6 offset-xl-1 col-md-6 col-md-12 col-lg-6">
              <div className="appointment_info">
                <div className="opacity_icon d-none d-lg-block">
                  <i className="flaticon-balance"></i>
                </div>
                <h3>Make an Appointment</h3>
                <p>
                  Many variations of passages of Lorem Ipsum available, but the majority
                  have suffered alteration in some.
                </p>
                <form action="#">
                  <div className="row">
                    <div className="col-xl-6 col-md-6">
                      <input type="text" placeholder="Your Name" />
                    </div>
                    <div className="col-xl-6 col-md-6">
                      <input type="email" placeholder="Your Email" />
                    </div>
                    <div className="col-xl-6 col-md-6">
                      <input type="text" placeholder="Phone no." />
                    </div>
                    <div className="col-xl-6 col-md-6">
                      <input id="datepicker" placeholder="Appointment date" />
                    </div>
                    <div className="col-xl-12">
                      <textarea placeholder="Message"></textarea>
                    </div>
                    <div className="col-xl-12">
                      <div className="appoinment_button">
                        <button className="boxed-btn5" type="submit">
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}