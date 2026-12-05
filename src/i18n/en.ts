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
        'Personal portfolio of Kassym Kuralay, a third-year Information Systems student at KBTU focused on software engineering, web development, and digital design.',
    },
    about: {
      title: 'About Me — KBTU Information Systems',
      description:
        'Education at Kazakh-British Technical University and Specialized School No. 178, learning timeline, coursework, and future goals.',
    },
    projects: {
      title: 'My Projects — KBTU Information Systems',
      description:
        'Case studies including Gym Booking System (Form & Field), Day Buddy with a Django backend, and the Java University Management System.',
    },
    skills: {
      title: 'My Skills — KBTU Information Systems',
      description:
        'Technical skills across Programming, Frontend, UI/UX Design, and Databases.',
    },
    activities: {
      title: 'Activities & Interests — KBTU Information Systems',
      description:
        'University mentoring, student involvement, additional courses, achievements, and personal interests.',
    },
    contact: {
      title: 'Get in Touch — KBTU Information Systems',
      description:
        'Connect via LinkedIn and read the portfolio privacy notice.',
    },
  },
  home: {
    kicker: 'Kazakh-British Technical University · Information Systems',
    headline: 'Information Systems Student & Aspiring Software Engineer',
    intro:
      'I am a third-year Information Systems student at KBTU. I enjoy building clean web applications, designing intuitive user interfaces, and turning ideas into reliable software.',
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
        description: 'Structured applications built with object-oriented design and clear system logic.',
      },
      {
        index: '02',
        label: 'Web',
        title: 'Web Development',
        description: 'Responsive, accessible interfaces with clear structure and visual hierarchy.',
      },
      {
        index: '03',
        label: 'Design',
        title: 'Digital Design',
        description: 'Clear, intuitive user flows and interactive prototypes created in Figma.',
      },
    ],
    featuredHeading: 'Selected Projects',
    featuredSubheading:
      'Open any project to explore its overview, features, technologies, and screenshots.',
    viewAllProjects: 'All projects',
    futurePreviewKicker: 'Next Step',
    futurePreviewTitle: 'Looking for a software engineering or full-stack internship',
    futurePreviewDescription:
      'Ready to learn from experienced teams, strengthen my frontend and backend skills, and contribute to real projects.',
    futurePreviewLink: 'About & Future Goals',
  },
  about: {
    kicker: 'Education & Background',
    title: 'About Me',
    lead: 'My academic path from Specialized School No. 178 to my third year studying Information Systems at Kazakh-British Technical University.',
    institutionCard: {
      universityLabel: 'University',
      universityName: 'Kazakh-British Technical University (KBTU)',
      majorLabel: 'Major',
      majorName: 'Information Systems',
      standingLabel: 'Year of Study',
      standingValue: 'Third-year student',
      previousSchoolLabel: 'High School',
      previousSchoolName: 'Specialized School No. 178',
    },
    courseworkHeading: 'Relevant Coursework',
    courseworkIntro:
      'Filter by category or open any subject below to read its main topics.',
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
        focus: 'Building responsive web pages, interactive client-side logic, and structured layouts.',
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
        focus: 'Foundational problem solving, control flow, functions, and structured coding practices.',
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
        focus: 'Core data structures, algorithm efficiency, sorting, searching, and graph algorithms.',
      },
      {
        id: 'computer-architecture',
        name: 'Computer Architecture',
        category: 'systems',
        categoryLabel: 'Systems & Data',
        focus: 'How processors, memory hierarchy, and low-level instructions execute programs.',
      },
      {
        id: 'it-infrastructure-networks',
        name: 'IT Infrastructure and Computer Networks',
        category: 'systems',
        categoryLabel: 'Systems & Data',
        focus: 'Network layers, IP addressing, protocols, and core IT infrastructure concepts.',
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
        focus: 'Requirements gathering, system design, testing workflows, and technical documentation.',
      },
      {
        id: 'cybersecurity',
        name: 'Cybersecurity',
        categoryLabel: 'In Progress',
        focus: 'Information security principles, common vulnerabilities, threat awareness, and data protection.',
      },
      {
        id: 'ethical-digital-design',
        name: 'Ethical Digital Design',
        categoryLabel: 'In Progress',
        focus: 'Accessible interfaces, user privacy, and responsible digital product design.',
      },
    ],
    timelineHeading: 'Learning Journey',
    timelineIntro:
      'Select any stage on the timeline to see how my studies progressed.',
    timeline: [
      {
        index: '01',
        stage: 'School Foundation',
        institution: 'Specialized School No. 178',
        summary:
          'Built strong study habits and completed a school biology research project.',
      },
      {
        index: '02',
        stage: 'Programming Fundamentals',
        institution: 'KBTU · Early Studies',
        summary:
          'Learned problem solving in C++, Python, and Java along with algorithms and discrete math.',
      },
      {
        index: '03',
        stage: 'Web, Databases & Systems',
        institution: 'KBTU · Core Major',
        summary:
          'Built web applications, designed relational database schemas, and studied networking fundamentals.',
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
    futureLead: 'Where I want to grow as I transition from academic projects to software engineering teams.',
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
          'Keep strengthening my skills across user interfaces, server logic, relational data, and maintainable system design.',
      },
      {
        index: '03',
        title: 'Build Practical Software Products',
        description:
          'Create reliable, useful applications that solve everyday problems clearly and effectively.',
      },
    ],
  },
  projects: {
    kicker: 'Selected Work',
    title: 'My Projects',
    lead: 'Case studies from web development, Django backend, and Java object-oriented programming coursework.',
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
    fullSizeHint: 'Click image for full-size preview',
    illustrationBadge: 'Project illustration',
    illustrationCaption: 'Project illustration — representative image, not an actual application screenshot.',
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
          'Form & Field homepage introducing the studio, upcoming classes, and trainer overview.',
          'Interactive class schedule with date, class type, difficulty, branch, and trainer filters.',
          'Personal bookings page displaying total reservations, upcoming classes, and attendance history.',
        ],
        architectureNote:
          'Designed to make finding classes, reserving spots, and managing bookings clear across every screen.',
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
          'An academic web application built with a Django backend that helps people arrange safe meetups through a social feed, meetup calendar, and user profiles.',
        academicContext: 'Web Application & Backend Coursework',
        stack: ['Django', 'Python', 'HTML/CSS', 'Meetup Calendar'],
        highlights: [
          'Social feed with public posts, community safety guidelines, and an activity sidebar.',
          'Interactive month-by-month meetup calendar for planning and reviewing scheduled events.',
          'Customizable user profile with bio, district, interests, and meetup preferences.',
        ],
        architectureNote:
          'Built with Django templates, relational data models, and clear community safety guidelines for everyday meetups.',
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
        subtitle: 'Java console application for academic administration',
        summary:
          'A Java console application created for Object-Oriented Programming that models students, courses, registration, and university workflows.',
        academicContext: 'Object-Oriented Programming (KBTU)',
        stack: ['Java', 'OOP', 'Class Modeling', 'Console Interface'],
        highlights: [
          'Object-oriented structure connecting students, instructors, and courses.',
          'Practical use of encapsulation, inheritance, and polymorphism.',
          'Interactive terminal menu for course registration and academic tasks.',
        ],
        architectureNote:
          'Structured around clear class responsibilities and clean relationships between university entities.',
        galleryCaptions: [],
      },
    ],
  },
  skills: {
    kicker: 'Technical Capabilities',
    title: 'My Skills',
    lead: 'Select a category to explore the programming languages, frameworks, and design practices I work with.',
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
              'Structured programming, memory fundamentals, and standard template library containers.',
            items: ['C++ Syntax', 'Pointers & References', 'STL Containers', 'Algorithmic Logic'],
          },
          {
            id: 'java',
            title: 'Java',
            context: 'Object-Oriented Systems',
            description:
              'Modular object-oriented console applications such as the University Management System.',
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
          'Turning product ideas into clear wireframes, interactive prototypes, and accessible layouts in Figma.',
        items: ['Figma', 'Wireframing', 'Prototyping', 'User Flows', 'Visual Hierarchy', 'Accessible UI'],
      },
      {
        id: 'databases',
        title: 'Databases',
        context: 'Relational data & queries',
        description:
          'Designing relational tables, entity relationships, normalized schemas, and SQL queries.',
        items: ['SQL', 'Relational Database Fundamentals', 'Schema Design', 'Normalization', 'Joins & Queries'],
      },
    ],
  },
  activities: {
    kicker: 'Campus & Interests',
    title: 'Activities & Interests',
    lead: 'University involvement, additional courses, early academic milestones, and personal hobbies.',
    extracurricularHeading: 'Extracurricular Activities',
    extracurricularLead: 'Community roles and campus involvement.',
    extracurricularList: [
      {
        id: 'orientation-mentor',
        category: 'Mentorship',
        title: 'KBTU Orientation Day Mentor',
        description:
          'Welcomed incoming first-year students during Orientation Day, answered their questions, and helped them adjust to campus life.',
      },
      {
        id: 'student-organization',
        category: 'Community',
        title: 'KBTU Student Organization Member',
        description:
          'Collaborated with fellow students inside a university organization to help organize events and campus activities.',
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
          'Completed an English course to read technical documentation fluently and communicate clearly in team settings.',
      },
      {
        id: 'biology-project',
        category: 'Research',
        title: 'School Biology Project',
        description:
          'Completed a biology research project at Specialized School No. 178, developing early research and presentation skills.',
      },
    ],
    interestsHeading: 'Personal Interests',
    interestsLead: 'Everyday hobbies I enjoy outside of studying and programming.',
    interests: [
      {
        title: 'Baking',
        note: 'Trying new recipes and enjoying the process of making something from scratch.',
      },
      {
        title: 'Reading',
        note: 'Unwinding with books to discover new ideas and explore different perspectives.',
      },
      {
        title: 'Watching TV Series',
        note: 'Enjoying well-written stories, character development, and visual storytelling.',
      },
    ],
  },
  contact: {
    kicker: 'Contact & Privacy',
    title: 'Get in Touch',
    lead: 'For internship opportunities or collaboration, feel free to connect with me on LinkedIn.',
    linkedinHeading: 'LinkedIn',
    linkedinDescription:
      'LinkedIn is my primary channel for professional communication, internship inquiries, and connecting with fellow developers.',
    linkedinActionActive: 'Open LinkedIn Profile',
    linkedinPendingLabel: 'Coming soon',
    linkedinPendingTitle: 'LinkedIn profile link will be added here',
    linkedinPendingHelp:
      'This contact button can be connected by adding your LinkedIn URL in src/data/profile.config.ts.',
    privacyHeading: 'Privacy Notice',
    privacyStatement:
      'This portfolio shares only my academic background, coursework projects, and professional contact link. Personal phone numbers, email addresses, home addresses, grades, and private documents are not published.',
    privacyPoints: [
      'No visitor tracking or analytics cookies are used.',
      'Your selected language and theme are stored only in your own browser.',
    ],
  },
  footer: {
    navigationTitle: 'Navigation',
    academicNote: 'Information Systems Student · Kazakh-British Technical University',
  },
};
