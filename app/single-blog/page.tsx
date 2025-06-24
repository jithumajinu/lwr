import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lawyer - Single Blog',
}

export default function SingleBlog() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12">
          <h1>Single Blog</h1>
          <p>Single blog content will be added here.</p>
        </div>
      </div>
    </div>
  )
}