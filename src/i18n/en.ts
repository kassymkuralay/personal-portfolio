import {PortfolioTranslations} from './types';

export const en: PortfolioTranslations = {
  languageName: 'English',
  languageShort: 'ENG',
  accessibility: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Primary navigation',
    mobileNavToggle: 'Open navigation menu',
    mobileNavClose: 'Close navigation menu',
    languageSwitcher: 'Select interface language',
    themeToggleToDark: 'Switch to dark theme',
    themeToggleToLight: 'Switch to light theme',
    projectFilterGroup: 'Filter projects by category',
    courseworkFilterGroup: 'Filter completed coursework by category',
    skillCategoryTabs: 'Browse skill categories',
    caseStudyTabs: 'Case study sections',
    closeModal: 'Close project details',
    closeLightbox: 'Close full-size image preview',
    previousImage: 'Previous screenshot',
    nextImage: 'Next screenshot',
    openFullSize: 'Open full-size preview',
    portraitCaption: 'Personal photograph',
  },
  brand: {
    wordmark: 'Portfolio · KBTU',
    defaultOwnerLabel: 'Third-Year Information Systems Student',
  },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    activities: 'Activities',
    contact: 'Contact',
  },
  preferences: {
    lightMode: 'Light',
    darkMode: 'Dark',
  },
  meta: {
    home: {
      title: 'Kassym Kuralay — Information Systems Portfolio',
      description:
        'Personal portfolio of a third-year Information Systems student at KBTU focused on software engineering, web development, and digital design.',
    },
    about: {
      title: 'About, Education & Future Goals — KBTU Information Systems',
      description:
        'Education at Kazakh-British Technical University and Specialized School No. 178, interactive learning timeline, coursework, and future career goals.',
    },
    projects: {
      title: 'Projects — KBTU Information Systems',
      description:
        'Visual case studies including Gym Booking System (Form & Field), Day Buddy with Django backend, and Java University Management System.',
    },
    skills: {
      title: 'Skills — KBTU Information Systems',
      description:
        'Technical capabilities across Programming, Frontend, UI/UX Design, and Databases.',
    },
    activities: {
      title: 'Activities & Personal Interests — KBTU Information Systems',
      description:
        'Campus mentorship, additional courses, achievements, and personal interests.',
    },
    contact: {
      title: 'Contact — KBTU Information Systems',
      description:
        'Connect via LinkedIn and review the portfolio privacy statement.',
    },
  },
  home: {
    kicker: 'Kazakh-British Technical University · Information Systems',
    headline: 'Information Systems Student & Aspiring Software Engineer',
    intro:
      'I am a third-year Information Systems student at KBTU. I enjoy building clean web applications, designing clear user interfaces, and turning ideas into thoughtful software.',
    primaryCta: 'View Projects',
    secondaryCta: 'Contact',
    scrollExplore: 'Scroll to explore',
    portraitPlaceholderTitle: 'Personal Photo',
    portraitPlaceholderNote: 'Personal photograph will be added soon.',
    portraitConfiguredAlt: 'Portrait of a third-year Information Systems student at KBTU',
    overviewHeading: 'Focus Areas',
    overviewPillars: [
      {
        index: '01',
        label: 'Engineering',
        title: 'Software Engineering',
        description: 'Structured programs built with object-oriented design and clear system logic.',
      },
      {
        index: '02',
        label: 'Web',
        title: 'Web Development',
        description: 'Responsive, accessible interfaces with thoughtful layout hierarchy.',
      },
      {
        index: '03',
        label: 'Design',
        title: 'Digital Design',
        description: 'Calm, intuitive user flows and interactive prototypes crafted in Figma.',
      },
    ],
    featuredHeading: 'Selected Projects',
    featuredSubheading:
      'Explore each project case study for overview, features, technologies, and screenshots.',
    viewAllProjects: 'All projects',
    futurePreviewKicker: 'Next Step',
    futurePreviewTitle: 'Looking for a software engineering or full-stack internship',
    futurePreviewDescription:
      'Ready to learn from experienced teams, strengthen my frontend and backend skills, and contribute to meaningful projects.',
    futurePreviewLink: 'Education & Future Goals',
  },
  about: {
    kicker: 'Education & Story',
    title: 'About & Education',
    lead: 'From Specialized School No. 178 to my third year studying Information Systems at Kazakh-British Technical University.',
    institutionCard: {
      universityLabel: 'University',
      universityName: 'Kazakh-British Technical University (KBTU)',
      majorLabel: 'Major',
      majorName: 'Information Systems',
      standingLabel: 'Standing',
      standingValue: 'Third-year student',
      previousSchoolLabel: 'Previous School',
      previousSchoolName: 'Specialized School No. 178',
    },
    courseworkHeading: 'Relevant Coursework',
    courseworkIntro:
      'Select a category or open any subject below to inspect its core focus.',
    courseworkCategories: [
      {id: 'all', label: 'All Completed'},
      {id: 'software', label: 'Software & Web'},
      {id: 'systems', label: 'Systems & Data'},
      {id: 'foundations', label: 'Math & Foundations'},
    ],
    completedHeading: 'Completed Coursework',
    completedCoursework: [
      {
        id: 'web-development',
        name: 'Web Development',
        category: 'software',
        categoryLabel: 'Software & Web',
        focus: 'Building responsive web pages, interactive client logic, and structured page layouts.',
      },
      {
        id: 'oop-design',
        name: 'Object-Oriented Programming and Design',
        category: 'software',
        categoryLabel: 'Software & Web',
        focus: 'Designing classes, inheritance, encapsulation, and modular Java applications.',
      },
      {
        id: 'programming-principles',
        name: 'Programming Principles I & II',
        category: 'software',
        categoryLabel: 'Software & Web',
        focus: 'Foundational problem solving, control flow, functions, and structured coding habits.',
      },
      {
        id: 'databases',
        name: 'Databases',
        category: 'systems',
        categoryLabel: 'Systems & Data',
        focus: 'Relational data modeling, schema normalization, and writing SQL queries.',
      },
      {
        id: 'algorithms-data-structures',
        name: 'Algorithms and Data Structures',
        category: 'systems',
        categoryLabel: 'Systems & Data',
        focus: 'Core data structures, algorithm efficiency, sorting, searching, and graph logic.',
      },
      {
        id: 'computer-architecture',
        name: 'Computer Architecture',
        category: 'systems',
        categoryLabel: 'Systems & Data',
        focus: 'How processors, memory hierarchies, and low-level instructions execute programs.',
      },
      {
        id: 'it-infrastructure-networks',
        name: 'IT Infrastructure and Computer Networks',
        category: 'systems',
        categoryLabel: 'Systems & Data',
        focus: 'Network layers, addressing, protocols, and core infrastructure concepts.',
      },
      {
        id: 'discrete-structures',
        name: 'Discrete Structures',
        category: 'foundations',
        categoryLabel: 'Math & Foundations',
        focus: 'Logic, sets, relations, combinatorics, and mathematical foundations for computing.',
      },
      {
        id: 'statistics',
        name: 'Statistics',
        category: 'foundations',
        categoryLabel: 'Math & Foundations',
        focus: 'Probability fundamentals, data analysis, and interpreting quantitative patterns.',
      },
    ],
    currentHeading: 'Current Coursework',
    currentCoursework: [
      {
        id: 'software-engineering',
        name: 'Software Engineering',
        categoryLabel: 'In Progress',
        focus: 'Requirements gathering, system design, testing workflows, and team-ready documentation.',
      },
      {
        id: 'cybersecurity',
        name: 'Cybersecurity',
        categoryLabel: 'In Progress',
        focus: 'Security principles, common vulnerabilities, threat awareness, and data protection.',
      },
      {
        id: 'ethical-digital-design',
        name: 'Ethical Digital Design',
        categoryLabel: 'In Progress',
        focus: 'Accessible interfaces, user privacy, and respectful digital product decisions.',
      },
    ],
    timelineHeading: 'Learning Journey',
    timelineIntro:
      'Select any stage on the timeline to inspect how my focus evolved.',
    timeline: [
      {
        index: '01',
        stage: 'School Foundation',
        institution: 'Specialized School No. 178',
        summary:
          'Built strong academic habits and completed a school biology research project.',
      },
      {
        index: '02',
        stage: 'Programming Fundamentals',
        institution: 'KBTU · Early Studies',
        summary:
          'Learned core problem solving in C++, Python, and Java along with algorithms and discrete math.',
      },
      {
        index: '03',
        stage: 'Web, Databases & Systems',
        institution: 'KBTU · Core Major',
        summary:
          'Developed web applications, relational database schemas, and networking foundations.',
      },
      {
        index: '04',
        stage: 'Engineering & Design',
        institution: 'KBTU · Third Year',
        summary:
          'Combining software engineering, cybersecurity, and ethical digital design while preparing for internships.',
      },
    ],
    futureHeading: 'Future Goals',
    futureLead: 'Where I want to grow as I move from student projects into real-world software teams.',
    futureGoals: [
      {
        index: '01',
        title: 'Software Engineering or Full-Stack Internship',
        description:
          'Join an engineering team as an intern to learn from experienced developers and contribute to production software.',
      },
      {
        index: '02',
        title: 'Deepen Frontend, Backend & Architecture',
        description:
          'Keep strengthening my craft across user interfaces, server logic, relational data, and maintainable system design.',
      },
      {
        index: '03',
        title: 'Build Practical & Thoughtful Products',
        description:
          'Create calm, useful applications that solve everyday problems cleanly and respectfully.',
      },
    ],
  },
  projects: {
    kicker: 'Selected Work',
    title: 'Projects',
    lead: 'Visual case studies from web development, Django backend, and Java object-oriented coursework.',
    filters: [
      {id: 'all', label: 'All Projects'},
      {id: 'web', label: 'Web Applications'},
      {id: 'prototype', label: 'Django Backend'},
      {id: 'oop', label: 'Java OOP'},
    ],
    tabs: {
      overview: 'Overview',
      features: 'Features',
      technologies: 'Technologies',
      gallery: 'Gallery',
    },
    countLabel: 'Showing',
    inspectButton: 'View Case Study',
    liveProjectButton: 'Live Project',
    closeDetailsButton: 'Close',
    highlightsHeading: 'Key Features',
    architectureHeading: 'Design & Approach',
    contextHeading: 'Coursework Context',
    stackHeading: 'Technologies Used',
    galleryHeading: 'Screenshots',
    fullSizeHint: 'Click screenshot for full-size preview',
    illustrationBadge: 'Project illustration',
    illustrationCaption: 'Project illustration — representative artwork, not an actual application screenshot.',
    emptyState: 'No projects match this category.',
    items: [
      {
        id: 'gym-booking',
        index: '01',
        category: 'web',
        categoryLabel: 'Web Application',
        title: 'Gym Booking System',
        subtitle: 'Form & Field class scheduling, registration, booking, and cancellation',
        summary:
          'An academic web application where users can register an account, browse fitness class schedules, reserve a spot, and track or cancel bookings.',
        academicContext: 'Web Development Coursework',
        stack: ['HTML', 'CSS', 'JavaScript', 'Schedule Filtering'],
        highlights: [
          'Form & Field homepage introducing studio philosophy, class discovery, and trainer preview.',
          'Interactive class schedule with date, class type, difficulty, branch, and trainer filters.',
          'Personal bookings view displaying total reservations, upcoming classes, and attendance history.',
        ],
        architectureNote:
          'Focused on making class discovery, reservation, and booking management clear and effortless across every screen.',
        galleryCaptions: [
          'Gym Booking System — Form & Field Homepage',
          'Gym Booking System — Class Schedule & Filters',
          'Gym Booking System — My Bookings & Attendance',
        ],
      },
      {
        id: 'day-buddy',
        index: '02',
        category: 'prototype',
        categoryLabel: 'Django Web Application',
        title: 'Day Buddy',
        subtitle: 'Academic web application with Django backend, social feed, calendar, and profiles',
        summary:
          'An academic web application built with a Django backend that helps people connect for safe social meetups through a social feed, meetup calendar, and user profiles.',
        academicContext: 'Web Application & Backend Coursework',
        stack: ['Django', 'Python', 'HTML/CSS', 'Meetup Calendar'],
        highlights: [
          'Social feed with public posts, community safety guidelines, and activity sidebar.',
          'Interactive month-by-month meetup calendar for planning and viewing scheduled plans.',
          'Customizable user profiles with personal bio, district, interests, and meetup category settings.',
        ],
        architectureNote:
          'Structured around Django templates, relational models, and clear community safety cues for organizing everyday meetups.',
        galleryCaptions: [
          'Day Buddy — Social Feed & Safety Overview',
          'Day Buddy — Meetup Calendar (My Plans)',
          'Day Buddy — User Profile & Interests Setup',
        ],
      },
      {
        id: 'university-management',
        index: '03',
        category: 'oop',
        categoryLabel: 'Java OOP',
        title: 'University Management System',
        subtitle: 'Java terminal application for academic management',
        summary:
          'A Java console application created for Object-Oriented Programming, modeling students, courses, registration, and university workflows.',
        academicContext: 'Object-Oriented Programming (KBTU)',
        stack: ['Java', 'OOP', 'Class Modeling', 'Terminal UI'],
        highlights: [
          'Object-oriented structure connecting students, instructors, and courses.',
          'Practical use of encapsulation, inheritance, and polymorphism.',
          'Interactive terminal menu for registration and academic tasks.',
        ],
        architectureNote:
          'Designed around clean class responsibilities and clear relationships between core university entities.',
        galleryCaptions: [],
      },
    ],
  },
  skills: {
    kicker: 'Capabilities',
    title: 'Skills & Technologies',
    lead: 'Choose a discipline to explore the languages, frameworks, and design practices I work with.',
    categories: [
      {
        id: 'programming',
        title: 'Programming',
        context: 'Problem solving, backend & OOP',
        description:
          'Writing structured code across Python, C++, and Java for algorithms, object-oriented design, and Django web coursework.',
        items: ['Python', 'C++', 'Java', 'Algorithms', 'OOP Design'],
        subgroups: [
          {
            id: 'python',
            title: 'Python',
            context: 'Django & Algorithms',
            description:
              'Algorithmic exercises, backend web coursework with Django, and clean scripting.',
            items: ['Core Python', 'Django Basics', 'Data Structures', 'Algorithms'],
          },
          {
            id: 'cpp',
            title: 'C++',
            context: 'Principles & STL',
            description:
              'Structured programming, memory fundamentals, and standard template containers.',
            items: ['C++ Syntax', 'Pointers & References', 'STL Containers', 'Algorithmic Logic'],
          },
          {
            id: 'java',
            title: 'Java',
            context: 'Object-Oriented Systems',
            description:
              'Modular object-oriented terminal applications such as the University Management System.',
            items: ['Java Core', 'OOP Design', 'Inheritance & Polymorphism', 'CLI Applications'],
          },
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend',
        context: 'Web interfaces & responsive layouts',
        description:
          'Building structured, accessible multi-page web interfaces with clean layout hierarchy and smooth interaction.',
        items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Responsive Design'],
      },
      {
        id: 'design',
        title: 'UI/UX Design',
        context: 'Wireframing & prototyping',
        description:
          'Translating product ideas into calm wireframes, interactive prototypes, and accessible layouts in Figma.',
        items: ['Figma', 'Wireframing', 'Prototyping', 'User Flows', 'Visual Hierarchy', 'Accessible UI'],
      },
      {
        id: 'databases',
        title: 'Databases',
        context: 'Relational data & queries',
        description:
          'Designing relational tables, clear entity relationships, normalized schemas, and SQL queries.',
        items: ['SQL', 'Relational Database Fundamentals', 'Schema Design', 'Normalization', 'Joins & Queries'],
      },
    ],
  },
  activities: {
    kicker: 'Beyond Code',
    title: 'Activities & Personal Interests',
    lead: 'Campus involvement, additional courses, early milestones, and personal hobbies outside of coding.',
    extracurricularHeading: 'Extracurricular Activities',
    extracurricularLead: 'Community roles and campus involvement.',
    extracurricularList: [
      {
        id: 'orientation-mentor',
        category: 'Mentorship',
        title: 'KBTU Orientation Day Mentor',
        description:
          'Welcomed incoming first-year students during Orientation Day, answered their practical questions, and helped them settle comfortably into campus life.',
      },
      {
        id: 'student-organization',
        category: 'Community',
        title: 'KBTU Student Organization Member',
        description:
          'Collaborated with fellow students inside a university organization to organize events and contribute to campus activities.',
      },
    ],
    achievementsHeading: 'Achievements & Additional Courses',
    achievementsLead: 'Independent learning and early research milestones.',
    achievementsList: [
      {
        id: 'stepik-cybersecurity',
        category: 'Cybersecurity',
        title: 'Stepik Cybersecurity Course',
        description:
          'Completed an online course on Stepik covering core security principles, online safety, and common digital threats.',
      },
      {
        id: 'english-course',
        category: 'Communication',
        title: 'English Language Course',
        description:
          'Completed focused English study to read technical documentation fluently and communicate clearly in team settings.',
      },
      {
        id: 'biology-project',
        category: 'Research',
        title: 'School Biology Project',
        description:
          'Completed a biology research project at Specialized School No. 178, building early habits in investigation and presenting findings.',
      },
    ],
    interestsHeading: 'Personal Interests',
    interestsLead: 'Quiet everyday routines that recharge my creativity outside of coding.',
    interests: [
      {
        title: 'Baking',
        note: 'Trying new recipes and enjoying the calm, unhurried rhythm of making something from scratch.',
      },
      {
        title: 'Reading',
        note: 'Unwinding with books to discover new voices, slow down, and explore fresh perspectives.',
      },
      {
        title: 'Watching TV Series',
        note: 'Appreciating thoughtful storytelling, layered characters, and visual pacing.',
      },
    ],
  },
  contact: {
    kicker: 'Get in Touch',
    title: 'Contact & Privacy',
    lead: 'For internship opportunities or collaboration, feel free to connect with me on LinkedIn.',
    linkedinHeading: 'LinkedIn',
    linkedinDescription:
      'LinkedIn is my primary channel for professional communication, internship inquiries, and connecting with fellow developers.',
    linkedinActionActive: 'Open LinkedIn Profile',
    linkedinPendingLabel: 'Coming soon',
    linkedinPendingTitle: 'LinkedIn profile link will be added here',
    linkedinPendingHelp:
      'This contact button is ready and can be connected by adding your LinkedIn URL in src/data/profile.config.ts.',
    privacyHeading: 'Privacy Note',
    privacyStatement:
      'This portfolio shares only my academic background, coursework projects, and professional contact link. Personal phone numbers, email addresses, home addresses, grades, and private documents are intentionally not published.',
    privacyPoints: [
      'No visitor tracking or analytics cookies are used.',
      'Your selected language and theme are saved only in your own browser.',
    ],
  },
  footer: {
    navigationTitle: 'Navigation',
    academicNote: 'Information Systems Student · Kazakh-British Technical University',
  },
};
