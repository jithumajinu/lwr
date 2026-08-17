import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lawyer - Practice Area',
}

export default function Practice() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12">
          <div className="practice_area">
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
        </div>
      </div>
    </div>
  )
}