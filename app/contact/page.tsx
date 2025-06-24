import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lawyer - Contact',
}

export default function Contact() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12">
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
        </div>
      </div>
    </div>
  )
}