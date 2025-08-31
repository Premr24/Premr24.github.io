// Skills Data
const skillsData = [
    { title: "JAVA", icon: "fa-brands fa-java", color: "#f89820" },
    { title: "HTML5", icon: "fa-brands fa-html5", color: "#E34F26" },
    { title: "CSS3", icon: "fa-brands fa-css3-alt", color: "#1572B6" },
    { title: "JavaScript", icon: "fa-brands fa-js", color: "#F7DF1E" },
    { title: "Git", icon: "fa-brands fa-git-alt", color: "#F05032" },
    { title: "GitHub", icon: "fa-brands fa-github", color: "#181717" },
    { title: "Spring Boot", icon: "fa-solid fa-leaf", color: "#6DB33F" },
    { title: "SQL", icon: "fa-solid fa-database", color: "#4479A1" },
];

// Experience Data (Placeholder)
const experienceData = [
    {
        title: "Not yet employed",
        description: "I am currently a student and actively seeking internship opportunities to gain practical experience in the field of software development."
    },
];

// Education Data
const educationData = [
    {
        title: "Bachelor of Engineering (BE)",
        description: "Currently pursuing a degree in Computer Engineering, focusing on software development , data science and systems design."
    },
    {
        title: "High School",
        description: "Completed with a focus on science and mathematics, laying the foundation for my technical career."
    },
];


// Projects Data
const projectsData = [
    {
        id: "notice-hub",
        title: "Notice Hub (Major Project)",
        icon: "fa-solid fa-bullhorn",
        description: "A comprehensive communication platform with a Spring Boot backend and two front-ends: a web dashboard for Admins and an Android app for Teachers and Students. Features role-based access control (Admin, Teacher, Student) using Spring Security, enabling targeted notice publication to specific departments or student batches.",
        techStack: ["Java", "Spring Boot", "Spring Security", "MySQL", "Android", "REST API"],
        githubLink: "https://github.com/Premr24/Notice-Hub-Repo" // <-- UPDATE THIS LINK
    },
    {
        id: "bms-api",
        title: "Banking Management System API",
        icon: "fa-solid fa-building-columns",
        description: "A REST API for a banking application built with Spring Boot and MySQL. Features include account creation, balance inquiries, deposits, withdrawals, and account deletion.",
        techStack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "REST API"],
        githubLink: "https://github.com/Premr24/REST-API-for-BMS-springboot" 
    },
    {
        id: "ems-api",
        title: "Employee Management System API",
        icon: "fa-solid fa-users",
        description: "A simple REST API for an Employee Management System using Spring Boot and PostgreSQL. Implements full CRUD (Create, Retrieve, Update, Delete) operations.",
        techStack: ["Java", "Spring Boot", "PostgreSQL", "REST API"],
        githubLink: "https://github.com/Premr24/REST-API-for-EMS-springboot"
    },
    {
        id: "book-shop",
        title: "Book Shop Management System",
        icon: "fa-solid fa-book-open",
        description: "A desktop application developed in C# with roles for Admin and Cashier. The system includes features for inventory management, supplier tracking, and sales monitoring.",
        techStack: [".NET", "C#", "Visual Studio"],
        githubLink: "https://github.com/Premr24/Bookshop_Management_System" 
    },
    {
        id: "car-showroom",
        title: "Car-Show Room Management",
        icon: "fa-solid fa-car",
        description: "A console-based Java application to manage showrooms, employees, and cars. This system implements basic CRUD-like functionality using core object-oriented programming concepts.",
        techStack: ["Java", "OOP"],
        githubLink: "https://github.com/Premr24/CarShowRoom_Project" 
    },
    {
        id: "hospital-management",
        title: "Hospital Management System",
        icon: "fa-solid fa-hospital",
        description: "A console-based Java application that manages patient and doctor information, and handles the booking of appointments using MySQL database integration via JDBC.",
        techStack: ["Java", "MySQL", "JDBC"],
        githubLink: "https://github.com/Premr24/HospitalManagementSystem" 
    },
    {
        id: "hotel-reservation",
        title: "Hotel Reservation System",
        icon: "fa-solid fa-hotel",
        description: "A console-based Java application that handles room reservations, updates, and cancellations, using a MySQL database connected via JDBC.",
        techStack: ["Java", "MySQL", "JDBC"],
        githubLink: "https://github.com/Premr24/HotelReservationsSystem" 
    }
];

