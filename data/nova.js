export const brand = {
  name: "Nova Academy",
  tagline: "Level up your future",
  description:
    "Join Nova Academy’s live, beginner-friendly batches for Data Science and Application Development. Master real fundamentals, build projects you can actually show off, and start your tech journey with clarity — no prior coding experience required.",
  about:
    "We are a team of experienced developers aiming to teach students the necessary programming skills they require to lead the century. Starting early on programming fundamentals gives you an edge over others, building future applications and solving real world problems.",
  whatsappDisplay: "+91 9691552492",
  whatsappNumber: "919691552492",
  email: "support.novaacademy@gmail.com",
  address: "Vijay Nagar, Indore, Madhya Pradesh (452010)",
  updated: "December 5, 2026",
};

export const whyJoin = [
  { icon: "🤖", text: "Lead the AI Generation with solid fundamentals" },
  { icon: "🎥", text: "Live interactive sessions" },
  { icon: "🌱", text: "Beginner-friendly approach for skilling" },
  { icon: "🛠️", text: "Hands-on projects" },
  { icon: "⌨️", text: "Practical developer habits" },
];

export const courses = [
  {
    id: "python-data-science",
    name: "Python Data Science",
    image: "/images/course-python.png",
    topics: ["Python Fundamentals", "Data Analysis & Visualisation", "Introduction to Machine Learning", "Real-World Data Projects"],
    oldPrice: "999/-",
    price: "499/-",
    offer: "Limited time offer for module 1",
  },
  {
    id: "java-application-development",
    name: "Java Application Development",
    image: "/images/course-java.png",
    topics: ["Java Fundamentals", "Object-Oriented Programming (OOP)", "Application Development", "Building Real-World Applications"],
    oldPrice: "999/-",
    price: "499/-",
    offer: "Limited time offer for module 1",
  },
];

export const policies = [
  {
    id: "privacy",
    title: "Privacy Policy",
    updated: "December 5, 2026",
    blocks: [
      { p: "At Nova Academy, we respect your privacy and are committed to protecting the personal information you share with us when you visit our website, register for our demo sessions, or enroll in our live courses." },
      { h: "1. Information We Collect" },
      { p: "When you register for a course, submit a form, or make a payment on our website, we may collect the following details:" },
      { ul: ["Personal Details: Name, email address, phone number, and educational background (such as class/grade or institution, if requested)."] },
      { p: "Nova Academy does not collect, store, or process your credit/debit card numbers, UPI PINs, or bank account credentials on our servers." },
      { h: "2. How We Use Your Information" },
      { p: "We use the information you provide strictly for legitimate educational and operational purposes:" },
      { ul: [
        "To process your course registration and confirm your seat.",
        "To send class schedules, live session links (e.g., Google Meet), study materials, and batch announcements via email or WhatsApp.",
        "To respond to your support queries, technical issues, or refund requests.",
        "To improve our courses, curriculum, and website experience.",
      ] },
    ],
  },
  {
    id: "refund",
    title: "Cancellation & Refund Policy",
    updated: "December 21, 2026",
    blocks: [
      { p: "Thank you for choosing Nova Academy. Please read this policy carefully before completing any registration or payment on our website." },
      { ol: [
        ["Strict no cancellation policy.", " Once a registration or course enrollment is completed and payment is confirmed, it cannot be cancelled by the student under any circumstances. Please review the course syllabus, batch schedule, and requirements carefully before enrolling."],
        ["No Refund Policy:", " All fees paid to Nova Academy for live batches, courses, workshops, or digital learning materials are non-refundable and non-transferable."],
        ["Failed Transactions:", " If your transactions fail due to technical issues, please contact us within 48 hours with your payment ID/transaction screenshot. Once verified, the duplicate amount will be refunded."],
      ] },
    ],
  },
];

// Order matches the top tabs.
export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "courses", label: "Courses" },
  { id: "contact", label: "Contact Us" },
  { id: "terms", label: "Terms and Conditions" },
];
