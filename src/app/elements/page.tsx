import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lawyer - Elements',
}

export default function Elements() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12">
          <h1>Elements</h1>
          <p>Elements content will be added here.</p>
        </div>
      </div>
    </div>
  )
}