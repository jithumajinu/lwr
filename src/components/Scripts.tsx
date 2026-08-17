'use client'

import { useEffect } from 'react'

export default function Scripts() {
  useEffect(() => {
    const scripts = [
      '/js/vendor/modernizr-3.5.0.min.js',
      '/js/vendor/jquery-1.12.4.min.js',
      '/js/jquery.validate.min.js',
      '/js/jquery.form.js',
      '/js/popper.min.js',
      '/js/bootstrap.min.js',
      '/js/owl.carousel.min.js',
      '/js/isotope.pkgd.min.js',
      '/js/ajax-form.js',
      '/js/waypoints.min.js',
      '/js/jquery.counterup.min.js',
      '/js/imagesloaded.pkgd.min.js',
      '/js/scrollIt.js',
      '/js/jquery.scrollUp.min.js',
      '/js/wow.min.js',
      '/js/nice-select.min.js',
      '/js/gijgo.min.js',
      '/js/jquery.slicknav.min.js',
      '/js/jquery.magnific-popup.min.js',
      '/js/plugins.js',
      '/js/jquery.ajaxchimp.min.js',
      '/js/mail-script.js',
      '/js/contact.js',
      '/js/main.js'
    ]

    let loadedCount = 0
    scripts.forEach((src, index) => {
      const script = document.createElement('script')
      script.src = src
      script.onload = () => {
        loadedCount++
        if (loadedCount === scripts.length) {
          // All scripts loaded
        }
      }
      document.body.appendChild(script)
    })
  }, [])

  return null
}