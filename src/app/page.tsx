export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="slider_area" id="home">
        <div className="slider_area_inner slider_bg_1 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-7">
                <div className="single_slider">
                  <div className="slider_text">
                    <h3>
                      Comprehensive Legal Solutions in Civil & Criminal Matters <br />
                      Law Advice and Support
                    </h3>
                    {/* <p>Your Legal Bridge Between  and Kerala — Civil, Criminal & Advisory Services</p> */}
                    <p>Your Pathway to Justice — Civil and Criminal Solutions</p>
                    <a href="#" className="boxed-btn4">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="about_area" id="about">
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
                  Trust-Focused <br />
                  Refined & Global
                </h3>
                <p>
                  At Jeejan Thankachan Associates, we blend precision with passion — delivering legal solutions that stand up in court and stand out in quality.
                  With unwavering commitment and strategic excellence, we handle civil, criminal, and advisory matters that shape justice across borders.
                </p>
                {/* <div className="signature">
                  <img src="/img/about/signature.png" alt="" />
                </div> */}
              </div>
            </div>
            <div className="col-xl-6 col-md-6">
              <div className="single_about_info text-center">
                <div className="about_thumb">
                  <div className="image_hover">
                    <div className="hover_inner">
                      <h2>100%</h2>
                      <span>Crisp & Direct</span>
                    </div>
                  </div>
                </div>
                <h3>Clear & Professional</h3>
                <p>
                  With years of experience in civil and criminal law, Jeejan Thankachan is committed to upholding justice with integrity, dedication, and deep legal insight. Every case is handled with personal attention and strategic precision.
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

      {/* Practice Area */}
      <div className="practice_area" id="practice">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-xl-12">
              <div className="section_title text-center mb-60">
                <h3>Practice Area</h3>
                <p>
                  Many variations of passages of Lorem Ipsum available, but the majority
                  have <br /> suffered alteration in some.
                </p>
              </div>
            </div>
          </div>
          <div className="row no-gutters">
            <div className="col-xl-3 col-md-6">
              <div className="single_practice">
                <div className="practice_image">
                  <img src="/img/practice/1.png" alt="" />
                </div>
                <div className="practice_hover text-center">
                  <div className="hover_inner">
                    <i className="flaticon-case"></i>
                    <h3>Business Law</h3>
                    <p>
                      There are many variations of passages of <br /> Lorem Ipsum available,{' '}
                      <br /> but the majority have suffered
                    </p>
                    <a href="#" className="lern_more">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="single_practice">
                <div className="practice_image">
                  <img src="/img/practice/2.png" alt="" />
                </div>
                <div className="practice_hover text-center">
                  <div className="hover_inner">
                    <i className="flaticon-courthouse"></i>
                    <h3>Finance Law</h3>
                    <p>
                      There are many variations of passages of <br /> Lorem Ipsum available,{' '}
                      <br /> but the majority have suffered
                    </p>
                    <a href="#" className="lern_more">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="single_practice">
                <div className="practice_image">
                  <img src="/img/practice/3.png" alt="" />
                </div>
                <div className="practice_hover text-center">
                  <div className="hover_inner">
                    <i className="flaticon-judge"></i>
                    <h3>Family Law</h3>
                    <p>
                      There are many variations of passages of <br /> Lorem Ipsum available,{' '}
                      <br /> but the majority have suffered
                    </p>
                    <a href="#" className="lern_more">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="single_practice">
                <div className="practice_image">
                  <img src="/img/practice/4.png" alt="" />
                </div>
                <div className="practice_hover text-center">
                  <div className="hover_inner">
                    <i className="flaticon-jury"></i>
                    <h3>Education Law</h3>
                    <p>
                      There are many variations of passages of <br /> Lorem Ipsum available,{' '}
                      <br /> but the majority have suffered
                    </p>
                    <a href="#" className="lern_more">
                      Learn More
                    </a>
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
      <div className="appointment_area" id="contact">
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
                <h3>Book Your Legal Consultation</h3>
                <p>
                  Get expert advice—fast, confidential, and effective.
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