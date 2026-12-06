// Personalize these values with your exact public profile URLs/usernames.
export const profile = {
  name: "Kishan Gupta",
  role: "Full Stack Developer",
  location: "India",
  email: "Kishangupta02000@gmail.com",
  github: "https://github.com/Kishan-2288",
  githubUsername: "Kishan-2288",
  leetcode: "https://leetcode.com/u/Lk3M1mD9Vv/",
  leetcodeUsername: "Kishan Gupta", // Add your LeetCode username to enable live stats.
  codolio: "https://codolio.com/profile/Kishan01",
  linkedin: "https://www.linkedin.com/in/kishan-gupta-a03384281/",
  resume: "/Kishan-Gupta-Resume.pdf",
};

export const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "C"] },
  { group: "Frontend", items: ["HTML5", "CSS3", "React.js", "Responsive UI"] },
  { group: "Backend", items: ["Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { group: "Database & Tools", items: ["PostgreSQL", "SQL", "Redis", "Git", "GitHub", "Docker"] },
  { group: "Core CS", items: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

export const projects = [
  {
    slug: "saral-ai", number: "01", name: "Saral AI", category: "AI · SaaS · Healthcare",
    description: "A WhatsApp AI appointment assistant that helps businesses automate appointment booking and customer conversations, with an initial focus on hospitals and clinics.",
    longDescription: "Saral AI is designed to make appointment operations simpler for service businesses. It connects conversational entry points with booking workflows, staff tools, payment handling and backend services. The product is being developed with healthcare as its first vertical, while supporting other service industries.",
    highlights: ["Public booking links from WhatsApp and Instagram", "Admin and receptionist workflows", "Razorpay payment integration and appointment lifecycle", "FastAPI backend with PostgreSQL and Redis"],
    stack: ["React", "FastAPI", "Python", "PostgreSQL", "Redis", "Razorpay"],
    featured: true, github: "https://github.com/Kishan-2288/Saral-AI", demo: "",
    screenshots: ["/projects/saral-ai-1.png", "/projects/saral-ai-2.png"],
    role: "Full-stack product development"
  },
  {
    slug: "aircraft-digital-twin", number: "02", name: "Aircraft Maintenance Digital Twin", category: "Digital Twin · Engineering",
    description: "A digital-twin project focused on aircraft maintenance, bringing aircraft-related information into a digital monitoring and maintenance workflow.",
    longDescription: "This project explores how a digital representation can support aircraft maintenance workflows. The portfolio description is intentionally high-level; add the exact modules, model inputs and outcomes from your implementation before publishing.",
    highlights: ["Digital representation of aircraft systems", "Maintenance-focused information and monitoring", "Engineering problem-solving through software"],
    stack: ["Python", "Web Development", "Digital Twin"], github: "https://github.com/Kishan-2288/VyomDrishti", demo: "",
    screenshots: ["/projects/aircraft-twin-1.png"], role: "Project development"
  },
  {
    slug: "ecommerce-website", number: "03", name: "E-Commerce Website", category: "Web Application",
    description: "An online shopping experience with product discovery and a familiar storefront interface.",
    longDescription: "A frontend web application concept for browsing products and moving through a core shopping experience. Add the exact implemented functionality and repository before publishing.",
    highlights: ["Product listing and browsing experience", "Responsive user interface", "Core shopping flow and interactions"],
    stack: ["HTML", "CSS", "JavaScript"], github: "https://github.com/Kishan-2288/SuperMart", demo: "",
    screenshots: ["/projects/ecommerce-1.png"], role: "Frontend development"
  },
  {
    slug: "student-management-system", number: "04", name: "Student Management System", category: "Management System",
    description: "A web-based system concept for organizing student information and academic records.",
    longDescription: "A student information management project intended to organize academic records and administrative workflows. Add the exact modules, database schema and features from your implementation.",
    highlights: ["Student record management", "Structured information display", "Academic administration workflow"],
    stack: ["Web Development", "Database"], github: "https://github.com/Kishan-2288/StudentManagmentSystem", demo: "",
    screenshots: ["/projects/student-system-1.png"], role: "Application development"
  },
];

export const achievements = [
  { value: "2nd", label: "DevFusion challenge", detail: "Team Sudarshan · Full Stack Application Development Challenge" },
  { value: "4", label: "Featured projects", detail: "Practical software experiences" },
];
