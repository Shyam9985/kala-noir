/**
 * Site Configuration
 * Centralized configuration for all business information, contact details, and social media links
 * Update this file to change information across the entire website
 */

const siteConfig = {
  // Business Information
  business: {
    name: 'KALANOIR',
    tagline: 'Born in black, living in kalanoir.',
    description: 'Where artistry meets intention. Every tattoo tells a story, and we\'re here to help you tell yours.',
    founded: '2024', // Update with actual founding year
  },

  // Contact Information
  contact: {
    phone: {
      display: '+91 95530 26999',
      link: 'tel:+919553026999',
      raw: '919553026999'
    },
    email: {
      display: 'kalanoirtattoo@gmail.com',
      link: 'mailto:kalanoirtattoo@gmail.com'
    },
    address: {
      street: 'Near Chiranjeevi Bus stand, Kambala Cheruvu',
      city: 'Rajamahendravaram',
      state: 'Andhra Pradesh',
      pincode: '533015',
      country: 'India',
      full: 'Near Chiranjeevi Bus stand, Kambala Cheruvu, Rajamahendravaram, Andhra Pradesh 533015'
    },
    workingHours: {
      weekdays: {
        days: 'Monday - Saturday',
        hours: '10 AM - 9 PM',
        display: 'Mon - Sat: 10 AM - 9 PM'
      },
      weekend: {
        days: 'Sunday',
        hours: '10 AM - 6 PM',
        display: 'Sunday: 10 AM - 6 PM'
      }
    }
  },

  // Social Media Links
  social: {
    whatsapp: {
      url: 'https://wa.me/919553026999?text=Hi%20Kala%20Noir%20Tattoo%20Studio',
      handle: '@kalanoirtattoo',
      label: 'WhatsApp'
    },
    instagram: {
      url: 'https://www.instagram.com/kalanoirtattoo?igsh=MWhqNjY4ajc2Z2ds',
      handle: '@kalanoirtattoo',
      label: 'Instagram'
    },
    facebook: {
      url: 'https://www.facebook.com/share/16hZqHceiv/?mibextid=wwXIfr',
      handle: 'Kalanoir Tattoo Studio',
      label: 'Facebook'
    },
    // Add more social media as needed
    // twitter: {
    //   url: 'https://twitter.com/kalanoirtattoo',
    //   handle: '@kalanoirtattoo',
    //   label: 'Twitter'
    // }
  },

  // Google Maps
  maps: {
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.5!2d81.7833!3d17.0000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sNear%20Chiranjeevi%20Bus%20stand%2C%20Kambala%20Cheruvu%2C%20Rajamahendravaram%2C%20Andhra%20Pradesh%20533015!5e0!3m2!1sen!2sin!4v1706000000000!5m2!1sen!2sin',
    directUrl: 'https://maps.app.goo.gl/wQNAgPVfDTg2mwSH8?g_st=aw',
    coordinates: {
      lat: 17.0142775, // Update with exact coordinates
      lng: 81.7783055  // Update with exact coordinates
    }
  },

  // Form - Formspree forwards submissions to contact.email
  formspreeFormId: import.meta.env.VITE_FORMSPREE_ID || 'mgolvlbg',

  // Artists (for contact forms)
  artists: [
    'Abhiram',
    'Abhilash',
    'Naveen Kumar',
    'No Preference'
  ],

  // SEO & Meta Information (the live tags are in index.html; keep both in sync)
  seo: {
    title: 'Kalanoir Tattoo Studio | Premium Tattoos in Rajamahendravaram',
    description: 'Kalanoir Tattoo Studio - Where artistry meets intention. Professional tattoo artists in Rajamahendravaram, Andhra Pradesh. Custom designs, hygiene-focused, and artistic excellence.',
    keywords: 'tattoo studio, rajamahendravaram tattoos, custom tattoos, tattoo artists, andhra pradesh tattoos, kalanoir',
    ogImage: '/assets/images/og-image.jpg', // 1200x630 social share image
  },

  // Legal Pages
  legal: {
    lastUpdated: new Date().toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }
}

export default siteConfig
