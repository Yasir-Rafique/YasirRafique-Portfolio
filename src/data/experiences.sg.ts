import type { ProfessionalExperience } from "../domain/models";

export const experiences: ProfessionalExperience[] = [
  {
    role: "Senior Web Backend Developer (Node.js)",
    id: "experience.find-my-facility",
    company: "Find My Facility (FMF)",
    location: "London, England, United Kingdom",
    workType: "Remote",
    duration: "January 2024 - Present",
    description: [
      {
        text: "Led end-to-end implementation of **Stripe Connect**, designing scalable payment APIs, webhook architecture, and secure onboarding flows, enabling reliable multi-vendor transactions in production",
        resumePriority: "high",
      },
      {
        text: "Designed and scaled high-performance **RESTful APIs using Node.js**, improving system efficiency and reducing response latency",
        resumePriority: "high",
      },
      {
        text: "Led the **integration of OpenActive standards**, making platform data globally discoverable and driving **350%+ growth in new user traffic**",
        resumePriority: "high",
      },
      "Optimized backend logic and database queries, improving performance and supporting increased platform load",
      {
        text: "Managed and maintained **AWS infrastructure**, ensuring high availability, scalability, and reliable deployments",
        resumePriority: "high",
      },
      "Integrated third-party services (**HubSpot, Imin**) to streamline **CRM synchronization and user data flow**",
      {
        text: "Enhanced search and filtering capabilities (sports type, pricing, age range), resulting in **30% increase in user re-engagement**",
        resumePriority: "high",
      },
      "Introduced a **‘Featured’ prioritization system**, boosting visibility of high-value listings and improving platform monetization",
      "Improved authentication and data pipelines, enabling seamless **user onboarding and system integration**",
    ],
    stack: [
      "Node.js",
      "MongoDB",
      "Express.js",
      "JavaScript",
      "AWS",
      "HubSpot",
      "Firebase",
      "Agora",
      "Stripe",
    ],
  },
  {
    role: "Web Backend Developer (Node.js)",
    id: "experience.helply",
    company: "Helply",
    location: "United Arab Emirates",
    workType: "Remote",
    duration: "January 2023 - December 2023",
    description: [
      {
        text: "Supported platform growth to 196+ active users, 561+ bookings, and 12+ onboarded therapists by optimizing backend performance and integrating scalable third-party services",
        resumePriority: "high",
      },
      {
        text: "Designed and implemented **modular backend architecture**, improving code maintainability and accelerating feature development",
        resumePriority: "high",
      },
      {
        text: "Integrated third-party services including **Stripe (payments)** and **Agora (real-time communication)** to enhance platform capabilities",
        resumePriority: "high",
      },
      {
        text: "Optimized backend logic and database queries, reducing **API response times by 30%** and improving overall system performance",
        resumePriority: "high",
      },
      "Developed and documented APIs using **Postman**, improving collaboration and reducing onboarding time for developers",
    ],
    stack: [
      "Node.js",
      "MongoDB",
      "Express.js",
      "JavaScript",
      "Stripe",
      "Agora",
    ],
  },
  {
    role: "Web Backend Developer (Node.js)",
    id: "experience.signator",
    company: "Signator",
    location: "United Arab Emirates",
    workType: "Remote",
    duration: "January 2021 - December 2022",
    description: [
      {
        text: "Developed and maintained **scalable backend systems** for an AI-powered resume builder using Node.js and MongoDB",
        resumePriority: "high",
      },
      "Designed and implemented **robust RESTful APIs** for user profiling, resume generation, and data management",
      {
        text: "Integrated **Puppeteer-based PDF generation**, enabling automated creation of high-quality, ATS-friendly resumes",
        resumePriority: "high",
      },
      {
        text: "Built secure data handling and storage mechanisms, ensuring **user privacy and data protection compliance**",
        resumePriority: "high",
      },
      "Optimized backend workflows to improve system reliability and reduce processing time for document generation",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "JavaScript", "Puppeteer"],
  },
  {
    role: "Full-Stack Developer (Node.js focused)",
    id: "experience.qjump",
    company: "QJump",
    location: "Dubai, UAE",
    workType: "Remote",
    duration: "July 2020 - December 2020",
    description: [
      {
        text: "Developed and maintained web application as a Full-Stack Developer handling both frontend and backend tasks",
        resumePriority: "high",
      },
      "**Fixed bugs** and implemented new functionalities to **enhance system performance** and user experience",
      "Built and managed systems using Node.js, Express.js, and MongoDB",
    ],
    stack: [
      "**MongoDB",
      "Bootstrap",
      "JavaScript",
      "Node.js",
      "HTML",
      "Express.js",
      "Cascading Style Sheets (CSS)**",
    ],
  },
  // {
  //   role: "Web Developer Internship",
  //   company: "KodeAlpha",
  //   location: "Islamabad, Pakistan",
  //   workType: "Onsite",
  //   duration: "July 2018 - August 2018",
  //   description: [
  //     "Developed and maintained the company website and management systems using PHP (Laravel), MySQL, HTML, CSS, and Bootstrap.",
  //     "Led the **development of KodeAlpha Website** and Hospital Management System, ensuring seamless functionality and user-friendly interfaces.",
  //     "Collaborated with cross-functional teams to deliver high-quality web solutions tailored to business needs.",
  //   ],
  //   stack: [
  //     "**Laravel",
  //     "Bootstrap",
  //     "MySQL",
  //     "HTML",
  //     "PHP",
  //     "Cascading Style Sheets (CSS)**",
  //   ],
  //   logo: "",
  // },
  // {
  //   role: "Web Developer Internship",
  //   company: "Hexacrew Software Solutions",
  //   location: "Rawalpindi, Pakistan",
  //   workType: "Onsite",
  //   duration: "May 2018 - June 2018",
  //   description: [
  //     "Project: Mr.Cod Restaurant Management System",
  //     "Developed and maintained the Restaurant Management System using PHP (Laravel), MySQL, HTML, CSS, and Bootstrap to streamline order processing and restaurant operations.",
  //     "Led the backend development, ensuring efficient database management and optimized query performance for a **seamless user experience**.",
  //     "Collaborated with team members to enhance system functionalities, **improving order tracking**, table reservations, and menu management",
  //   ],
  //   stack: [
  //     "**Laravel",
  //     "Bootstrap",
  //     "CodeIgniter",
  //     "MySQL",
  //     "HTML",
  //     "PHP",
  //     "Cascading Style Sheets (CSS)**",
  //   ],
  //   logo: "",
  // },
];

export default experiences;
