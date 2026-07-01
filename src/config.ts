export const config = {
    developer: {
        name: "Reagan",
        fullName: "Reagan Munene",
        title: "Full-Stack Developer",
        description: "Full-stack builder creating digital experiences that respect humans and scale with clarity. Accessibility is my north star."
    },
    social: {
        github: "reaganmunene",
        email: "reaganunene36@gmail.com",
        location: "Nairobi, Kenya"
    },
    about: {
        title: "About Me",
        description: "Passionate full-stack developer with 3+ years of experience building scalable web applications and REST APIs. I specialize in Node.js/Express backend development, PostgreSQL database design, and modern frontend technologies, with hands-on experience in cloud deployments and third-party payment integrations."
    },
    experiences: [
        {
            position: "Freelance Full-Stack Developer",
            company: "Self-Employed",
            period: "Jan 2023 - Present",
            location: "Remote",
            description: "Designing and building full-featured web applications including inventory, invoicing, payments, and customer management systems for clients, with a focus on clean architecture and production-ready code.",
            responsibilities: [
                "Designed and built Orthogenics, a dental retail management system with inventory tracking, order processing, invoicing, and customer management modules",
                "Implemented Safaricom Daraja M-Pesa C2B (Buy Goods/Till) payment integration for real-time payment processing, including validation and confirmation callbacks",
                "Architected PostgreSQL database schemas with Supabase and deployed production apps on Vercel with auto-deployment pipelines via GitHub webhooks",
                "Built and delivered MediBook, a healthcare appointment booking platform with role-based access control for patients, doctors, and administrators",
                "Assisted clients with third-party API integrations and Daraja shortcode whitelisting, drafting technical correspondence with Safaricom support teams"
            ],
            technologies: ["Node.js", "Express", "PostgreSQL", "Supabase", "Vercel", "Bootstrap 5"]
        },
        {
            position: "Junior Web Developer (Contract)",
            company: "Softworks Technologies",
            period: "Jun 2022 - Dec 2022",
            location: "Remote",
            description: "Developed internal dashboard UIs and collaborated with senior developers to migrate legacy systems to modern REST APIs, while supporting reporting infrastructure with SQL.",
            responsibilities: [
                "Developed internal dashboard UIs using Bootstrap 5 and vanilla JavaScript, reducing manual data entry time by 35%",
                "Collaborated with senior developers to migrate legacy PHP endpoints to Node.js/Express REST APIs",
                "Wrote SQL queries and stored procedures to power reporting modules used by operations teams",
                "Participated in code reviews and maintained documentation for onboarding new team members"
            ],
            technologies: ["Node.js", "Express", "Bootstrap 5", "JavaScript", "SQL", "PHP"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Orthogenics — Dental Retail Management System",
            category: "Full Stack",
            technologies: "Node.js, Express, PostgreSQL, Supabase, Vercel, Bootstrap 5",
            image: "/images/project-1.webp"
        },
        {
            id: 2,
            title: "MediBook — Healthcare Appointment Platform",
            category: "Full Stack",
            technologies: "Node.js, Express, PostgreSQL, JWT, CSS Custom Properties",
            image: "/images/project-2.webp"
        },
        {
            id: 3,
            title: "RestroOrder — Restaurant Ordering System",
            category: "Full Stack",
            technologies: "Node.js, Express, PostgreSQL, Stored Procedures",
            image: "/images/project-3.webp"
        },
        {
            id: 4,
            title: "ShopTrack — E-Commerce Inventory Tracker",
            category: "Full Stack",
            technologies: "Node.js, Express, PostgreSQL, Bootstrap 5, Chart.js",
            image: "/images/project-4.webp"
        }
    ],
    contact: {
        email: "reaganunene36@gmail.com",
        github: "https://github.com/reaganmunene",
        linkedin: "https://www.linkedin.com",
        twitter: "https://x.com",
        instagram: "https://www.instagram.com"
    },
    skills: {
        develop: {
            title: "DEVELOP",
            description: "Full-stack development with Node.js, PostgreSQL, and modern web technologies",
            details: "Building scalable web applications and REST APIs using Node.js, Express, and PostgreSQL. Experienced in cloud deployments on Vercel/Supabase and payment integrations such as Safaricom Daraja M-Pesa.",
            tools: ["JavaScript", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Supabase", "Bootstrap 5", "REST APIs", "JWT", "Git"]
        },
        design: {
            title: "DESIGN",
            description: "Responsive UI and dashboard design with a focus on usability",
            details: "Building clean, responsive interfaces and dashboards, with attention to accessibility and practical, user-friendly design for real-world business tools.",
            tools: ["Responsive Design", "Bootstrap", "Tabler Icons", "UI Design", "Prototyping", "Accessibility"]
        }
    }
};