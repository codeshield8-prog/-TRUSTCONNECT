export const siteConfig = {
  name: "TRUST CONNECT",
  shortName: "TRUST CONNECT",
  tagline: "Business Communication Platform",
  description:
    "TRUST CONNECT delivers smarter business communication with Bulk SMS, WhatsApp Business API, Voice API and Cloud Telephony solutions for startups, enterprises and agencies.",
  url: "https://trustconnect.example",
  phone: "+91 8826031870",
  phoneHref: "tel:+918826031870",
  whatsappNumber: "918826031870",
  email: "trustconnect984@gmail.com",
  emailHref: "mailto:trustconnect984@gmail.com",
  address: {
    full: "Room 112, 2-A/3, S/F Front Side, Kundan Mansion, Asaf Ali Road, Turkman Gate, Delhi, New Delhi – 110002, India.",
    lines: [
      "Room 112, 2-A/3, S/F Front Side,",
      "Kundan Mansion, Asaf Ali Road,",
      "Turkman Gate, Delhi,",
      "New Delhi – 110002, India.",
    ],
  },
};

export const whatsappLink = (message?: string) => {
  const text = encodeURIComponent(
    message ||
      "Hello TRUST CONNECT, I would like to know more about your business communication solutions.",
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Bulk SMS Services", href: "/bulk-sms" },
      { label: "WhatsApp Business API", href: "/whatsapp-business-api" },
      { label: "Voice API Solutions", href: "/voice-api" },
      { label: "Cloud Telephony", href: "/cloud-telephony" },
      { label: "OTP & Verification", href: "/otp-services" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
];
