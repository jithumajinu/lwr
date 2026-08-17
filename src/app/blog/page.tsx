import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lawyer - Blog',
}

export default function Blog() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12">
          <h1>Blog</h1>
          <p>Blog content will be added here.</p>
        </div>
      </div>
    </div>
  )
}