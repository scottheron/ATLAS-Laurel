export const clinic = {
  name: 'Laurel Dental Clinic',
  tagline: 'Top-Class Dentistry With Quality Patient Experience.',
  phone: '(360) 452-9744',
  phoneSpaced: '(360) 452 - 9744',
  phoneHref: 'tel:3604529744',
  email: 'Office@LaurelDentalClinic.Net',
  emailHref: 'mailto:office@laureldentalclinic.net',
  address: '104 W 3rd Street, Port Angeles, WA 98362',
  addressShort: '104 W 3rd St, Port Angeles, WA 98362',
  googleMapsUrl: 'https://maps.app.goo.gl/b6dVF6haXnYwTAaV9',
  googleReviewsUrl: 'https://g.page/LaurelDentalWA?share',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Laurel%20Dental%20Clinic%20104%20W%203rd%20St%2C%20Port%20Angeles%2C%20WA%2098362&t=m&z=15&output=embed&iwloc=near',
  facebookUrl: 'https://www.facebook.com/LaurelDentalWA/',
  payOnlineUrl: 'https://www.paymydentist.net/patientpay/78714?dataservicesid=78714WAD',
  newPatientPdf: '/docs/New-Patient-Forms.pdf',
  logo: '/images/Laurel_Logo_RGB-1-300x167.png',
  hours: [
    { day: 'Monday', hours: '8:00 am - 5:00 pm' },
    { day: 'Tuesday', hours: '8:00 am - 5:00 pm' },
    { day: 'Wednesday', hours: '8:00 am - 5:00 pm' },
    { day: 'Thursday', hours: '7:00 am - 4:00 pm' },
    { day: 'Friday', hours: '7:00 am - 2:00 pm' },
  ],
}

export const mainNav = [
  { label: 'Why Choose Us?', path: '/our-difference' },
  {
    label: 'About',
    path: '/meet-our-doctors',
    children: [
      { label: 'Meet Our Doctors', path: '/meet-our-doctors' },
      { label: 'Meet Our Team', path: '/meet-our-team' },
    ],
  },
  {
    label: 'Dental Services',
    path: '/dental-hygiene',
    children: [
      { label: 'Dental Hygiene in Port Angeles', path: '/dental-hygiene' },
      { label: 'Dental Implants in Port Angeles', path: '/dental-implants' },
      { label: 'Teeth Whitening in Port Angeles', path: '/teeth-whitening' },
      { label: 'Invisalign® in Port Angeles', path: '/invisalign' },
      { label: 'Dental Fillings', path: '/fillings' },
      { label: 'Sedation Dentistry in Port Angeles', path: '/sedation-dentistry' },
      { label: 'Dental Crowns in Port Angeles', path: '/dental-crowns' },
      { label: 'Root Canals in Port Angeles', path: '/root-canals' },
      { label: 'Wisdom Teeth & Surgeries in Port Angeles', path: '/wisdom-teeth-surgeries' },
      { label: 'Dental Emergency in Port Angeles', path: '/dental-emergency' },
    ],
  },
  {
    label: 'Patient Info',
    path: '/afford-your-care',
    children: [
      { label: 'New Patients', path: '/new-patient-info' },
      { label: 'Dental Insurance', path: '/afford-your-care' },
      { label: 'Pay Online', href: clinic.payOnlineUrl, external: true },
    ],
  },
  { label: 'Port Angeles Dental Blog', path: '/blog' },
  { label: 'Contact', path: '/contact-us' },
]

export const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'Meet Our Doctors', path: '/meet-our-doctors' },
  { label: 'Our Difference', path: '/our-difference' },
  { label: 'Afford Your Care', path: '/afford-your-care' },
  { label: 'New Patients', path: '/new-patient-info' },
  { label: 'Contact Us', path: '/contact-us' },
]
