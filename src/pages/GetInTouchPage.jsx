import React from 'react'
import GetInTouchSection from '../sections/GetInTouchSection'

/**
 * Get In Touch page - reuses GetInTouchSection (CTA to /book-appointment, no form).
 * Add route in App.jsx: <Route path="/get-in-touch" element={<GetInTouchPage />} />
 */
const GetInTouchPage = () => (
  <div className="min-h-screen pt-20 md:pt-24">
    <GetInTouchSection />
  </div>
)

export default GetInTouchPage
