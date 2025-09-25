// Job Portal Application - Enhanced with All New Features

// In-Memory Storage System (Simulating Local/Session Storage)
const userStorage = {
  users: [],
  currentUser: null,
  
  register(userData) {
    const existingUser = this.users.find(u => u.email === userData.email);
    if (existingUser) {
      return { success: false, message: 'Email already exists' };
    }
    
    const newUser = {
      id: Date.now(),
      fullName: userData.fullName,
      email: userData.email,
      password: userData.password,
      phone: userData.phone || '',
      experience: userData.experience || '',
      skills: userData.skills || '',
      createdAt: new Date(),
      appliedJobs: [],
      bookmarkedJobs: []
    };
    
    this.users.push(newUser);
    return { success: true, user: newUser };
  },
  
  login(email, password) {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      return { success: true, user: user };
    }
    return { success: false, message: 'Invalid credentials' };
  },
  
  logout() {
    this.currentUser = null;
  },
  
  isLoggedIn() {
    return this.currentUser !== null;
  },
  
  getCurrentUser() {
    return this.currentUser;
  },
  
  updateUser(userData) {
    if (this.currentUser) {
      Object.assign(this.currentUser, userData);
      return { success: true, user: this.currentUser };
    }
    return { success: false, message: 'No user logged in' };
  }
};

// Application Data with NEW FEATURES
const appData = {
  jobs: [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TCS",
      location: "Bangalore, India",
      salary: "₹8-15 LPA",
      type: "Full-time",
      category: "Software",
      description: "Build, test, install and maintain software systems. Apply analytical and problem-solving skills.",
      skills: ["Java", "Spring Boot", "Microservices", "AWS"],
      experience: "3-5 years",
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "Data Scientist",
      company: "Infosys",
      location: "Hyderabad, India",
      salary: "₹10-20 LPA",
      type: "Full-time",
      category: "Software",
      description: "Analyze large datasets to identify trends and patterns. Build predictive models using ML algorithms.",
      skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
      experience: "2-4 years",
      posted: "1 day ago"
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "Wipro",
      location: "Pune, India",
      salary: "₹6-18 LPA",
      type: "Full-time",
      category: "Software",
      description: "Develop user interfaces and server-side applications. Manage databases and server infrastructure.",
      skills: ["React", "Node.js", "MongoDB", "JavaScript"],
      experience: "1-3 years",
      posted: "3 days ago"
    },
    {
      id: 4,
      title: "Cloud Architect",
      company: "HCL Technologies",
      location: "Chennai, India",
      salary: "₹15-35 LPA",
      type: "Full-time",
      category: "Software",
      description: "Design cloud computing strategies and implement security measures. Optimize cloud costs and performance.",
      skills: ["AWS", "Azure", "Docker", "Kubernetes"],
      experience: "5-8 years",
      posted: "1 week ago"
    },
    {
      id: 5,
      title: "Business Analyst",
      company: "Tech Mahindra",
      location: "Mumbai, India",
      salary: "₹7-16 LPA",
      type: "Full-time",
      category: "Software",
      description: "Analyze business processes and requirements. Create documentation and facilitate communication.",
      skills: ["Business Analysis", "SQL", "Tableau", "Agile"],
      experience: "2-5 years",
      posted: "4 days ago"
    },
    {
      id: 6,
      title: "Marketing Manager",
      company: "Flipkart",
      location: "Bangalore, India",
      salary: "₹12-25 LPA",
      type: "Full-time",
      category: "Marketing",
      description: "Develop and execute marketing strategies. Manage digital campaigns and brand positioning.",
      skills: ["Digital Marketing", "SEO/SEM", "Analytics", "Strategy"],
      experience: "4-7 years",
      posted: "2 days ago"
    },
    {
      id: 7,
      title: "Financial Analyst",
      company: "HDFC Bank",
      location: "Mumbai, India",
      salary: "₹6-12 LPA",
      type: "Full-time",
      category: "Finance",
      description: "Analyze financial data and create reports. Support investment decisions and budgeting processes.",
      skills: ["Financial Analysis", "Excel", "SAP", "Risk Management"],
      experience: "2-4 years",
      posted: "5 days ago"
    },
    {
      id: 8,
      title: "UI/UX Designer",
      company: "Zomato",
      location: "Gurgaon, India",
      salary: "₹8-18 LPA",
      type: "Full-time",
      category: "Design",
      description: "Design user interfaces and enhance user experiences. Create wireframes and prototypes.",
      skills: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
      experience: "2-5 years",
      posted: "3 days ago"
    }
  ],
  
  categories: [
    { name: "Software Development", count: 1250, description: "Full-stack, frontend, backend, and mobile development roles", icon: "💻" },
    { name: "Data Science", count: 890, description: "Data analysis, machine learning, and AI engineering positions", icon: "📊" },
    { name: "Cloud Computing", count: 670, description: "AWS, Azure, DevOps, and cloud architecture roles", icon: "☁️" },
    { name: "Cybersecurity", count: 445, description: "Security analyst, ethical hacking, and compliance roles", icon: "🔒" },
    { name: "MCA Jobs", count: 2100, description: "Specialized roles perfect for MCA graduates", icon: "🎓" },
    { name: "Marketing", count: 780, description: "Digital marketing, content, and brand management roles", icon: "📈" },
    { name: "Finance", count: 520, description: "Financial analysis, accounting, and investment roles", icon: "💰" },
    { name: "Design", count: 340, description: "UI/UX, graphic design, and product design roles", icon: "🎨" }
  ],
  
  // ENHANCED MCA JOBS with new additions
  mcaJobs: [
    {
      id: 11,
      title: "Software Developer - MCA Preferred",
      company: "TCS",
      location: "Multiple Locations",
      salary: "₹4-8 LPA",
      type: "Full-time",
      description: "Fresh MCA graduates welcome. Training provided for software development lifecycle.",
      skills: ["Java", "C++", "Database Management", "Software Testing"],
      experience: "0-2 years",
      posted: "1 day ago"
    },
    {
      id: 12,
      title: "System Analyst - MCA",
      company: "Infosys",
      location: "Bangalore, India",
      salary: "₹6-18 LPA",
      type: "Full-time",
      description: "Analyze existing systems and identify improvement opportunities for MCA professionals.",
      skills: ["System Analysis", "Business Processes", "Documentation"],
      experience: "1-4 years",
      posted: "2 days ago"
    },
    {
      id: 13,
      title: "Database Administrator - MCA",
      company: "Wipro",
      location: "Hyderabad, India",
      salary: "₹5-14 LPA",
      type: "Full-time",
      description: "Manage and maintain database systems. Perfect opportunity for MCA graduates.",
      skills: ["MySQL", "Oracle", "Database Design", "SQL"],
      experience: "1-3 years",
      posted: "3 days ago"
    },
    // NEW MCA JOBS
    {
      id: 14,
      title: "QA Engineer - MCA",
      company: "Capgemini",
      location: "Pune, India",
      salary: "₹4-9 LPA",
      type: "Full-time",
      description: "Test web and mobile applications. Fresh MCA graduates welcome.",
      skills: ["Selenium", "JUnit", "TestNG", "Manual Testing"],
      experience: "0-2 years",
      posted: "Today"
    },
    {
      id: 15,
      title: "Junior DevOps - MCA",
      company: "LTI",
      location: "Mumbai, India",
      salary: "₹5-10 LPA",
      type: "Full-time",
      description: "CI/CD pipeline setup and cloud infrastructure management.",
      skills: ["Git", "Docker", "Jenkins", "AWS"],
      experience: "0-1 years",
      posted: "Today"
    },
    {
      id: 16,
      title: "BI Analyst - MCA",
      company: "Deloitte",
      location: "Hyderabad, India",
      salary: "₹6-12 LPA",
      type: "Full-time",
      description: "Create dashboards and analyze business data for insights.",
      skills: ["PowerBI", "SQL", "Tableau", "Excel"],
      experience: "1-3 years",
      posted: "1 day ago"
    },
    {
      id: 17,
      title: "Frontend Developer - MCA",
      company: "Accenture",
      location: "Bangalore, India",
      salary: "₹5-11 LPA",
      type: "Full-time",
      description: "Build responsive web applications using modern frameworks.",
      skills: ["React", "JavaScript", "CSS", "HTML"],
      experience: "0-2 years",
      posted: "2 days ago"
    },
    {
      id: 18,
      title: "Backend Developer - MCA",
      company: "Cognizant",
      location: "Chennai, India",
      salary: "₹6-13 LPA",
      type: "Full-time",
      description: "Develop APIs and server-side applications for enterprise clients.",
      skills: ["Node.js", "Python", "MongoDB", "REST APIs"],
      experience: "1-3 years",
      posted: "3 days ago"
    }
  ],
  
  companies: [
    {name: "TCS", jobs: 450, logo: "🏢"},
    {name: "Infosys", jobs: 380, logo: "🏢"},
    {name: "Wipro", jobs: 290, logo: "🏢"},
    {name: "HCL Technologies", jobs: 240, logo: "🏢"},
    {name: "Tech Mahindra", jobs: 180, logo: "🏢"},
    {name: "Flipkart", jobs: 120, logo: "🏢"},
    {name: "Amazon India", jobs: 200, logo: "🏢"},
    {name: "Google India", jobs: 85, logo: "🏢"}
  ],
  
  // ENHANCED ROADMAPS with new additions
  roadmaps: [
    {
      domain: "Software Development",
      icon: "💻",
      description: "Complete roadmap for becoming a software developer",
      steps: [
        {title: "Programming Fundamentals", skills: ["JavaScript", "Python", "Java"], duration: "2-3 months"},
        {title: "Data Structures & Algorithms", skills: ["Arrays", "Linked Lists", "Trees", "Graphs"], duration: "2-3 months"},
        {title: "Frontend Development", skills: ["HTML", "CSS", "React", "Vue.js"], duration: "3-4 months"},
        {title: "Backend Development", skills: ["Node.js", "Express", "Database Design"], duration: "3-4 months"},
        {title: "DevOps & Deployment", skills: ["Git", "Docker", "AWS", "CI/CD"], duration: "2-3 months"}
      ]
    },
    {
      domain: "Data Science",
      icon: "📊",
      description: "Complete roadmap for data science career",
      steps: [
        {title: "Statistics & Mathematics", skills: ["Statistics", "Linear Algebra", "Calculus"], duration: "2-3 months"},
        {title: "Programming", skills: ["Python", "R", "SQL"], duration: "2-3 months"},
        {title: "Data Analysis", skills: ["Pandas", "NumPy", "Data Visualization"], duration: "3-4 months"},
        {title: "Machine Learning", skills: ["Scikit-learn", "TensorFlow", "PyTorch"], duration: "4-5 months"},
        {title: "Deployment", skills: ["MLOps", "Model Deployment", "Cloud Platforms"], duration: "2-3 months"}
      ]
    },
    {
      domain: "Cloud Computing",
      icon: "☁️",
      description: "Complete roadmap for cloud engineering",
      steps: [
        {title: "Cloud Fundamentals", skills: ["Cloud Concepts", "Service Models", "Deployment Models"], duration: "1-2 months"},
        {title: "AWS/Azure Basics", skills: ["EC2", "S3", "VPC", "IAM"], duration: "2-3 months"},
        {title: "DevOps Tools", skills: ["Docker", "Kubernetes", "Jenkins"], duration: "3-4 months"},
        {title: "Infrastructure as Code", skills: ["Terraform", "CloudFormation", "Ansible"], duration: "2-3 months"},
        {title: "Monitoring & Security", skills: ["CloudWatch", "Security Best Practices"], duration: "2-3 months"}
      ]
    },
    // NEW ROADMAPS
    {
      domain: "Cybersecurity",
      icon: "🛡️",
      description: "Complete roadmap to become a cybersecurity expert",
      steps: [
        {title: "Networking Fundamentals", skills: ["TCP/IP", "OSI Model", "Subnetting"], duration: "1-2 months"},
        {title: "Security Basics", skills: ["Firewalls", "IDS/IPS", "VPN"], duration: "2-3 months"},
        {title: "Ethical Hacking", skills: ["Penetration Testing", "Vulnerability Assessment"], duration: "3-4 months"}
      ]
    },
    {
      domain: "Mobile Development",
      icon: "📱",
      description: "Complete roadmap for Android and iOS development",
      steps: [
        {title: "Programming Languages", skills: ["Kotlin", "Swift", "Flutter"], duration: "2-3 months"},
        {title: "Mobile UI/UX", skills: ["Material Design", "Human Interface Guidelines"], duration: "1-2 months"},
        {title: "App Store Deployment", skills: ["Play Store", "App Store", "Testing"], duration: "1-2 months"}
      ]
    },
    {
      domain: "Product Management",
      icon: "📊",
      description: "Complete roadmap for product management roles",
      steps: [
        {title: "Market Research", skills: ["User Personas", "Market Analysis"], duration: "1-2 months"},
        {title: "Product Strategy", skills: ["Roadmapping", "Feature Prioritization"], duration: "2-3 months"},
        {title: "Analytics & Growth", skills: ["Product Analytics", "A/B Testing"], duration: "2-3 months"}
      ]
    },
    {
      domain: "Digital Marketing",
      icon: "📈",
      description: "Complete roadmap for digital marketing careers",
      steps: [
        {title: "SEO & SEM", skills: ["Google Ads", "SEO Optimization"], duration: "2-3 months"},
        {title: "Social Media Marketing", skills: ["Facebook Ads", "Instagram Marketing"], duration: "1-2 months"},
        {title: "Analytics & Conversion", skills: ["Google Analytics", "Conversion Optimization"], duration: "2-3 months"}
      ]
    }
  ],

  // NEW COURSES DATA
  courses: [
    {
      id: 1,
      title: "Full Stack Web Development",
      provider: "TechAcademy",
      description: "Master modern web development with React, Node.js, and MongoDB. Build real-world projects and deploy them.",
      duration: "6 months",
      level: "Beginner to Advanced",
      price: "₹15,999",
      rating: 4.8,
      students: "12,450",
      skills: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
      icon: "💻"
    },
    {
      id: 2,
      title: "Data Science Masterclass",
      provider: "DataLearn Pro",
      description: "Comprehensive data science course covering Python, ML, and AI. Includes hands-on projects and career support.",
      duration: "8 months",
      level: "Intermediate",
      price: "₹24,999",
      rating: 4.9,
      students: "8,750",
      skills: ["Python", "Machine Learning", "Pandas", "TensorFlow", "Statistics"],
      icon: "📊"
    },
    {
      id: 3,
      title: "AWS Cloud Solutions Architect",
      provider: "CloudMasters",
      description: "Complete AWS certification preparation with practical labs and real-world scenarios.",
      duration: "4 months",
      level: "Intermediate",
      price: "₹18,999",
      rating: 4.7,
      students: "6,320",
      skills: ["AWS", "Cloud Architecture", "DevOps", "Docker", "Kubernetes"],
      icon: "☁️"
    },
    {
      id: 4,
      title: "Digital Marketing Pro",
      provider: "MarketGuru",
      description: "Master SEO, SEM, social media marketing, and analytics. Get industry-ready with live projects.",
      duration: "3 months",
      level: "Beginner",
      price: "₹12,999",
      rating: 4.6,
      students: "15,200",
      skills: ["SEO", "Google Ads", "Social Media", "Analytics", "Content Marketing"],
      icon: "📈"
    },
    {
      id: 5,
      title: "Mobile App Development",
      provider: "AppDev Institute",
      description: "Build native and cross-platform mobile apps using React Native and Flutter.",
      duration: "5 months",
      level: "Intermediate",
      price: "₹20,999",
      rating: 4.8,
      students: "7,890",
      skills: ["React Native", "Flutter", "Dart", "Mobile UI", "App Store"],
      icon: "📱"
    },
    {
      id: 6,
      title: "Cybersecurity Specialist",
      provider: "SecureLearn",
      description: "Learn ethical hacking, penetration testing, and security analysis. Industry certification included.",
      duration: "6 months",
      level: "Advanced",
      price: "₹28,999",
      rating: 4.9,
      students: "4,560",
      skills: ["Ethical Hacking", "Penetration Testing", "Network Security", "Cybersecurity", "Risk Assessment"],
      icon: "🛡️"
    }
  ]
};

// Application State with Load More functionality
let appState = {
  currentSection: 'home',
  displayedHomeJobs: 6,
  displayedMCAJobs: 3,
  homeJobsPerPage: 6,
  mcaJobsPerPage: 3
};

// DOM Elements
let elements = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeElements();
  setupNavigation();
  setupModals();
  setupFilters();
  setupSearch();
  setupLoadMore();
  populateContent();
  updateUIForAuthState();
  showWelcomeNotification();
});

function initializeElements() {
  elements = {
    // Navigation
    navLinks: document.querySelectorAll('.nav__link'),
    sections: document.querySelectorAll('.section'),
    navBrand: document.querySelector('.nav__brand'),
    navActions: document.getElementById('navActions'),
    
    // Buttons
    loginBtn: document.getElementById('loginBtn'),
    signupBtn: document.getElementById('signupBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    
    // Load More buttons
    loadMoreHomeJobs: document.getElementById('loadMoreHomeJobs'),
    loadMoreMCAJobs: document.getElementById('loadMoreMCAJobs'),
    
    // Modals
    loginModal: document.getElementById('loginModal'),
    signupModal: document.getElementById('signupModal'),
    applicationModal: document.getElementById('applicationModal'),
    userDropdown: document.getElementById('userDropdown'),
    
    // Forms
    loginForm: document.getElementById('loginForm'),
    signupForm: document.getElementById('signupForm'),
    applicationForm: document.getElementById('applicationForm'),
    
    // Modal switches
    switchToSignup: document.getElementById('switchToSignup'),
    switchToLogin: document.getElementById('switchToLogin'),
    
    // Content containers
    featuredJobsGrid: document.getElementById('featuredJobsGrid'),
    softwareJobsGrid: document.getElementById('softwareJobsGrid'),
    mcaJobsGrid: document.getElementById('mcaJobsGrid'),
    categoriesGrid: document.getElementById('categoriesGrid'),
    allCategoriesGrid: document.getElementById('allCategoriesGrid'),
    companiesGrid: document.getElementById('companiesGrid'),
    roadmapsGrid: document.getElementById('roadmapsGrid'),
    coursesGrid: document.getElementById('coursesGrid'),
    
    // Dropdown job lists
    bookmarkedJobsList: document.getElementById('bookmarkedJobsList'),
    appliedJobsList: document.getElementById('appliedJobsList'),
    
    // Search
    searchInputs: document.querySelectorAll('.search-input'),
    searchBtn: document.querySelector('.search-btn'),
    
    // Filters
    experienceFilter: document.getElementById('experienceFilter'),
    salaryFilter: document.getElementById('salaryFilter'),
    locationFilter: document.getElementById('locationFilter')
  };
}

function showWelcomeNotification() {
  setTimeout(() => {
    showNotification('Welcome to JobPortal - Your professional career companion! 🚀', 'success');
  }, 1000);
}

// Load More Setup
function setupLoadMore() {
  if (elements.loadMoreHomeJobs) {
    elements.loadMoreHomeJobs.addEventListener('click', loadMoreHomeJobs);
  }
  
  if (elements.loadMoreMCAJobs) {
    elements.loadMoreMCAJobs.addEventListener('click', loadMoreMCAJobs);
  }
}

function loadMoreHomeJobs() {
  appState.displayedHomeJobs += appState.homeJobsPerPage;
  populateFeaturedJobs();
  showNotification('More jobs loaded! 📋', 'success');
  
  // Hide button if all jobs are displayed
  const totalJobs = [...appData.jobs, ...appData.mcaJobs].length;
  if (appState.displayedHomeJobs >= totalJobs) {
    elements.loadMoreHomeJobs.style.display = 'none';
  }
}

function loadMoreMCAJobs() {
  appState.displayedMCAJobs += appState.mcaJobsPerPage;
  populateMCAJobs();
  showNotification('More MCA jobs loaded! 🎓', 'success');
  
  // Hide button if all MCA jobs are displayed
  if (appState.displayedMCAJobs >= appData.mcaJobs.length) {
    elements.loadMoreMCAJobs.style.display = 'none';
  }
}

// Navigation Setup
function setupNavigation() {
  // Navigation links
  elements.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      if (section) {
        showSection(section);
        updateActiveNavLink(link);
      }
    });
  });
  
  // Brand click - go to home
  if (elements.navBrand) {
    elements.navBrand.addEventListener('click', (e) => {
      e.preventDefault();
      showSection('home');
      updateActiveNavLink(document.querySelector('.nav__link[data-section="home"]'));
    });
  }
}

function showSection(sectionName) {
  elements.sections.forEach(section => {
    section.classList.remove('section--active');
  });
  
  const targetSection = document.getElementById(sectionName);
  if (targetSection) {
    targetSection.classList.add('section--active');
    appState.currentSection = sectionName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function updateActiveNavLink(activeLink) {
  elements.navLinks.forEach(link => link.classList.remove('active'));
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

// Modal Setup
function setupModals() {
  // Login/Signup button handlers
  if (elements.loginBtn) {
    elements.loginBtn.addEventListener('click', () => {
      if (userStorage.isLoggedIn()) {
        toggleUserDropdown();
      } else {
        showModal('loginModal');
      }
    });
  }
  
  if (elements.signupBtn) {
    elements.signupBtn.addEventListener('click', () => showModal('signupModal'));
  }
  
  // Modal switching
  if (elements.switchToSignup) {
    elements.switchToSignup.addEventListener('click', (e) => {
      e.preventDefault();
      hideModal('loginModal');
      showModal('signupModal');
    });
  }
  
  if (elements.switchToLogin) {
    elements.switchToLogin.addEventListener('click', (e) => {
      e.preventDefault();
      hideModal('signupModal');
      showModal('loginModal');
    });
  }
  
  // Modal close buttons
  document.querySelectorAll('.modal__close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modalId = btn.dataset.modal;
      hideModal(modalId);
    });
  });
  
  // Click outside to close modals
  document.querySelectorAll('.modal__overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        const modal = overlay.closest('.modal');
        if (modal) {
          hideModal(modal.id);
        }
      }
    });
  });
  
  // ESC key to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const visibleModal = document.querySelector('.modal:not(.hidden)');
      if (visibleModal) {
        hideModal(visibleModal.id);
      }
      // Also close user dropdown
      if (elements.userDropdown && !elements.userDropdown.classList.contains('hidden')) {
        elements.userDropdown.classList.add('hidden');
      }
    }
  });
  
  // Setup form handlers
  setupFormHandlers();
}

function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    const firstInput = modal.querySelector('input');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 100);
    }
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
  }
}

function setupFormHandlers() {
  // Login form
  if (elements.loginForm) {
    elements.loginForm.addEventListener('submit', handleLogin);
  }
  
  // Signup form  
  if (elements.signupForm) {
    elements.signupForm.addEventListener('submit', handleSignup);
  }
  
  // Application form
  if (elements.applicationForm) {
    elements.applicationForm.addEventListener('submit', handleJobApplication);
  }
}

function handleLogin(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const email = formData.get('email');
  const password = formData.get('password');
  
  if (!email || !password) {
    showNotification('Please fill in all required fields', 'error');
    return;
  }
  
  const result = userStorage.login(email, password);
  
  if (result.success) {
    hideModal('loginModal');
    updateUIForAuthState();
    showNotification(`Welcome back, ${result.user.fullName}! 🎉`, 'success');
    e.target.reset();
    updateDropdownJobLists();
  } else {
    showNotification(result.message, 'error');
  }
}

function handleSignup(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const password = formData.get('password');
  const confirmPassword = formData.get('confirmPassword');
  
  // Validation
  if (password !== confirmPassword) {
    showNotification('Passwords do not match!', 'error');
    return;
  }
  
  if (password.length < 6) {
    showNotification('Password must be at least 6 characters long', 'error');
    return;
  }
  
  const userData = {
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    password: password,
    phone: formData.get('phone'),
    experience: formData.get('experience'),
    skills: formData.get('skills')
  };
  
  const result = userStorage.register(userData);
  
  if (result.success) {
    // Auto login after successful registration
    userStorage.currentUser = result.user;
    hideModal('signupModal');
    updateUIForAuthState();
    showNotification(`Welcome to JobPortal, ${result.user.fullName}! 🎉`, 'success');
    e.target.reset();
    updateDropdownJobLists();
  } else {
    showNotification(result.message, 'error');
  }
}

function handleJobApplication(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const jobId = parseInt(e.target.dataset.jobId);
  
  if (!userStorage.isLoggedIn()) {
    showNotification('Please login to apply for jobs', 'error');
    return;
  }
  
  const currentUser = userStorage.getCurrentUser();
  if (!currentUser.appliedJobs.includes(jobId)) {
    currentUser.appliedJobs.push(jobId);
  }
  
  hideModal('applicationModal');
  showNotification('Application submitted successfully! We\'ll be in touch soon 📧', 'success');
  e.target.reset();
  populateContent(); // Refresh to show applied status
  updateDropdownJobLists();
}

function toggleUserDropdown() {
  if (elements.userDropdown) {
    elements.userDropdown.classList.toggle('hidden');
    if (!elements.userDropdown.classList.contains('hidden')) {
      updateDropdownJobLists();
    }
  }
}

// UPDATE DROPDOWN WITH JOB NAMES
function updateDropdownJobLists() {
  const currentUser = userStorage.getCurrentUser();
  if (!currentUser) return;
  
  const allJobs = [...appData.jobs, ...appData.mcaJobs];
  
  // Update bookmarked jobs list
  if (elements.bookmarkedJobsList) {
    if (currentUser.bookmarkedJobs.length > 0) {
      const bookmarkedJobNames = currentUser.bookmarkedJobs.map(jobId => {
        const job = allJobs.find(j => j.id === jobId);
        return job ? `<div class="job-list-item">${job.title} - ${job.company}</div>` : '';
      }).join('');
      elements.bookmarkedJobsList.innerHTML = bookmarkedJobNames;
    } else {
      elements.bookmarkedJobsList.innerHTML = '<div class="empty-list">No bookmarked jobs</div>';
    }
  }
  
  // Update applied jobs list
  if (elements.appliedJobsList) {
    if (currentUser.appliedJobs.length > 0) {
      const appliedJobNames = currentUser.appliedJobs.map(jobId => {
        const job = allJobs.find(j => j.id === jobId);
        return job ? `<div class="job-list-item">${job.title} - ${job.company}</div>` : '';
      }).join('');
      elements.appliedJobsList.innerHTML = appliedJobNames;
    } else {
      elements.appliedJobsList.innerHTML = '<div class="empty-list">No applications yet</div>';
    }
  }
}

function updateUIForAuthState() {
  const isLoggedIn = userStorage.isLoggedIn();
  const currentUser = userStorage.getCurrentUser();
  
  if (isLoggedIn && currentUser) {
    // Update header to show user info
    elements.navActions.innerHTML = `
      <div class="user-dropdown-container" style="position: relative;">
        <button class="user-button" id="userButton">
          <div class="user-avatar">
            <i class="fas fa-user"></i>
          </div>
          <span>Welcome, ${currentUser.fullName.split(' ')[0]}</span>
          <i class="fas fa-chevron-down"></i>
        </button>
      </div>
    `;
    
    // Move dropdown into the container for proper positioning
    const container = elements.navActions.querySelector('.user-dropdown-container');
    if (container && elements.userDropdown) {
      container.appendChild(elements.userDropdown);
    }
    
    // Update user dropdown info
    if (elements.userDropdown) {
      const userName = elements.userDropdown.querySelector('#userName');
      const userEmail = elements.userDropdown.querySelector('#userEmail');
      if (userName) userName.textContent = currentUser.fullName;
      if (userEmail) userEmail.textContent = currentUser.email;
    }
    
    // Setup user button click
    const userButton = document.getElementById('userButton');
    if (userButton) {
      userButton.addEventListener('click', toggleUserDropdown);
    }
    
    // Setup logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleLogout();
      });
    }
    
    updateDropdownJobLists();
    
  } else {
    // Show login/signup buttons
    elements.navActions.innerHTML = `
      <button class="btn btn--outline btn--sm" id="loginBtn">Login</button>
      <button class="btn btn--primary btn--sm" id="signupBtn">Sign Up</button>
    `;
    
    // Re-setup button handlers
    const newLoginBtn = document.getElementById('loginBtn');
    const newSignupBtn = document.getElementById('signupBtn');
    
    if (newLoginBtn) {
      newLoginBtn.addEventListener('click', () => showModal('loginModal'));
    }
    
    if (newSignupBtn) {
      newSignupBtn.addEventListener('click', () => showModal('signupModal'));
    }
    
    if (elements.userDropdown) {
      elements.userDropdown.classList.add('hidden');
      // Move dropdown back to body
      document.body.appendChild(elements.userDropdown);
    }
  }
}

function handleLogout() {
  userStorage.logout();
  updateUIForAuthState();
  populateContent(); // Refresh content to remove personal data
  showNotification('Successfully logged out. See you soon! 👋', 'info');
  
  // Hide dropdown
  if (elements.userDropdown) {
    elements.userDropdown.classList.add('hidden');
  }
}

// Content Population
function populateContent() {
  populateFeaturedJobs();
  populateCategories();
  populateCompanies();
  populateSoftwareJobs();
  populateMCAJobs();
  populateAllCategories();
  populateRoadmaps();
  populateCourses();
}

function populateFeaturedJobs() {
  if (elements.featuredJobsGrid) {
    const allJobs = [...appData.jobs, ...appData.mcaJobs];
    const randomJobs = getRandomJobs(appState.displayedHomeJobs, allJobs);
    elements.featuredJobsGrid.innerHTML = randomJobs.map(job => createJobCard(job)).join('');
    
    // Show/hide load more button
    if (elements.loadMoreHomeJobs) {
      elements.loadMoreHomeJobs.style.display = appState.displayedHomeJobs >= allJobs.length ? 'none' : 'block';
    }
  }
}

function populateSoftwareJobs() {
  if (elements.softwareJobsGrid) {
    const softwareJobs = appData.jobs.filter(job => job.category === 'Software');
    elements.softwareJobsGrid.innerHTML = softwareJobs.map(job => createJobCard(job)).join('');
  }
}

function populateMCAJobs() {
  if (elements.mcaJobsGrid) {
    const displayedJobs = appData.mcaJobs.slice(0, appState.displayedMCAJobs);
    elements.mcaJobsGrid.innerHTML = displayedJobs.map(job => createJobCard(job)).join('');
    
    // Show/hide load more button
    if (elements.loadMoreMCAJobs) {
      elements.loadMoreMCAJobs.style.display = appState.displayedMCAJobs >= appData.mcaJobs.length ? 'none' : 'block';
    }
  }
}

function populateCategories() {
  if (elements.categoriesGrid) {
    elements.categoriesGrid.innerHTML = appData.categories.slice(0, 6).map(category => createCategoryCard(category)).join('');
  }
}

function populateAllCategories() {
  if (elements.allCategoriesGrid) {
    elements.allCategoriesGrid.innerHTML = appData.categories.map(category => createCategoryCard(category, true)).join('');
  }
}

function populateCompanies() {
  if (elements.companiesGrid) {
    elements.companiesGrid.innerHTML = appData.companies.map(company => createCompanyCard(company)).join('');
  }
}

function populateRoadmaps() {
  if (elements.roadmapsGrid) {
    elements.roadmapsGrid.innerHTML = appData.roadmaps.map(roadmap => createRoadmapCard(roadmap)).join('');
  }
}

// NEW COURSES POPULATION
function populateCourses() {
  if (elements.coursesGrid) {
    elements.coursesGrid.innerHTML = appData.courses.map(course => createCourseCard(course)).join('');
  }
}

// Card Creators
function createJobCard(job) {
  const currentUser = userStorage.getCurrentUser();
  const isBookmarked = currentUser ? currentUser.bookmarkedJobs.includes(job.id) : false;
  const isApplied = currentUser ? currentUser.appliedJobs.includes(job.id) : false;
  
  return `
    <div class="job-card" data-job-id="${job.id}">
      <div class="job-card__header">
        <div>
          <h3 class="job-card__title">${job.title}</h3>
          <div class="job-card__company">${job.company}</div>
          <div class="job-card__location">
            <i class="fas fa-map-marker-alt"></i>
            ${job.location}
          </div>
        </div>
        <button class="job-card__bookmark ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark(${job.id})" title="Bookmark this job">
          <i class="fas fa-bookmark"></i>
        </button>
      </div>
      <div class="job-card__info">
        <div class="job-info-item">
          <i class="fas fa-money-bill-wave"></i>
          ${job.salary}
        </div>
        <div class="job-info-item">
          <i class="fas fa-clock"></i>
          ${job.type}
        </div>
        <div class="job-info-item">
          <i class="fas fa-user-tie"></i>
          ${job.experience}
        </div>
      </div>
      <p class="job-card__description">${job.description}</p>
      <div class="job-card__skills">
        ${job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
      <div class="job-card__footer">
        <span class="job-card__posted">Posted ${job.posted}</span>
        <button class="job-card__apply btn ${isApplied ? 'btn--secondary' : 'btn--primary'}" 
                onclick="applyForJob(${job.id})" 
                ${isApplied ? 'disabled' : ''}
                title="${isApplied ? 'Application submitted' : 'Apply for this position'}">
          ${isApplied ? '<i class="fas fa-check"></i> Applied' : '<i class="fas fa-paper-plane"></i> Apply Now'}
        </button>
      </div>
    </div>
  `;
}

function createCategoryCard(category, detailed = false) {
  return `
    <div class="category-card" onclick="showCategoryJobs('${category.name}')" title="Explore ${category.name} jobs">
      <div class="category-card__icon">${category.icon}</div>
      <h3 class="category-card__name">${category.name}</h3>
      <div class="category-card__count">${category.count.toLocaleString()} jobs available</div>
      ${detailed ? `<p class="category-card__description">${category.description}</p>` : ''}
    </div>
  `;
}

function createCompanyCard(company) {
  return `
    <div class="company-card" title="View jobs at ${company.name}">
      <div class="company-card__logo">${company.logo}</div>
      <h4 class="company-card__name">${company.name}</h4>
      <div class="company-card__jobs">${company.jobs} open positions</div>
    </div>
  `;
}

function createRoadmapCard(roadmap) {
  return `
    <div class="roadmap-card">
      <div class="roadmap-card__header">
        <div class="roadmap-card__icon">${roadmap.icon}</div>
        <h3 class="roadmap-card__title">${roadmap.domain}</h3>
        <p class="roadmap-card__description">${roadmap.description}</p>
      </div>
      <div class="roadmap-steps">
        ${roadmap.steps.map((step, index) => `
          <div class="roadmap-step">
            <h4 class="roadmap-step__title">Step ${index + 1}: ${step.title}</h4>
            <div class="roadmap-step__skills">
              ${step.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
            <div class="roadmap-step__duration"><i class="fas fa-clock"></i> Duration: ${step.duration}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// NEW COURSE CARD CREATOR
function createCourseCard(course) {
  return `
    <div class="course-card">
      <div class="course-card__header">
        <div class="course-card__icon">${course.icon}</div>
        <h3 class="course-card__title">${course.title}</h3>
        <div class="course-card__provider">${course.provider}</div>
      </div>
      <p class="course-card__description">${course.description}</p>
      <div class="course-card__info">
        <div class="course-info-item">
          <i class="fas fa-clock"></i>
          ${course.duration}
        </div>
        <div class="course-info-item">
          <i class="fas fa-level-up-alt"></i>
          ${course.level}
        </div>
        <div class="course-info-item">
          <i class="fas fa-users"></i>
          ${course.students} students
        </div>
      </div>
      <div class="course-card__skills">
        ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
      <div class="course-card__footer">
        <div class="course-card__rating">
          <i class="fas fa-star"></i>
          ${course.rating} rating
        </div>
        <button class="course-card__enroll btn btn--primary" onclick="enrollCourse(${course.id})" title="Enroll in this course">
          <i class="fas fa-graduation-cap"></i> Enroll - ${course.price}
        </button>
      </div>
    </div>
  `;
}

// Utility Functions
function getRandomJobs(count, jobsArray = null) {
  const allJobs = jobsArray || [...appData.jobs, ...appData.mcaJobs];
  const shuffled = allJobs.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function toggleBookmark(jobId) {
  if (!userStorage.isLoggedIn()) {
    showModal('loginModal');
    showNotification('Please login to bookmark jobs', 'info');
    return;
  }
  
  const currentUser = userStorage.getCurrentUser();
  const index = currentUser.bookmarkedJobs.indexOf(jobId);
  
  if (index > -1) {
    currentUser.bookmarkedJobs.splice(index, 1);
    showNotification('Job removed from bookmarks', 'info');
  } else {
    currentUser.bookmarkedJobs.push(jobId);
    showNotification('Job bookmarked successfully! ⭐', 'success');
  }
  
  populateContent(); // Refresh UI
  updateDropdownJobLists();
}

function applyForJob(jobId) {
  if (!userStorage.isLoggedIn()) {
    showModal('loginModal');
    showNotification('Please login to apply for jobs', 'info');
    return;
  }
  
  const currentUser = userStorage.getCurrentUser();
  
  if (currentUser.appliedJobs.includes(jobId)) {
    showNotification('You have already applied for this position!', 'info');
    return;
  }
  
  // Pre-fill form with user data
  const applicationForm = elements.applicationForm;
  if (applicationForm) {
    applicationForm.dataset.jobId = jobId;
    applicationForm.querySelector('input[name="fullName"]').value = currentUser.fullName || '';
    applicationForm.querySelector('input[name="email"]').value = currentUser.email || '';
    applicationForm.querySelector('input[name="phone"]').value = currentUser.phone || '';
  }
  
  // Update modal title
  const allJobs = [...appData.jobs, ...appData.mcaJobs];
  const job = allJobs.find(j => j.id === jobId);
  if (job) {
    const modalTitle = document.querySelector('#applicationModal .modal__header h3');
    if (modalTitle) {
      modalTitle.textContent = `Apply for ${job.title} at ${job.company}`;
    }
  }
  
  showModal('applicationModal');
}

// NEW COURSE ENROLLMENT FUNCTION
function enrollCourse(courseId) {
  if (!userStorage.isLoggedIn()) {
    showModal('loginModal');
    showNotification('Please login to enroll in courses', 'info');
    return;
  }
  
  const course = appData.courses.find(c => c.id === courseId);
  if (course) {
    showNotification(`Successfully enrolled in ${course.title}! 🎓`, 'success');
  }
}

function showCategoryJobs(categoryName) {
  showNotification(`Exploring ${categoryName} opportunities 🔍`, 'info');
  
  if (categoryName === 'MCA Jobs') {
    showSection('categories');
    updateActiveNavLink(document.querySelector('.nav__link[data-section="categories"]'));
    
    setTimeout(() => {
      const mcaSection = document.querySelector('.mca-jobs-section');
      if (mcaSection) {
        mcaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 300);
  } else {
    showSection('jobs');
    updateActiveNavLink(document.querySelector('.nav__link[data-section="jobs"]'));
  }
}

// Search Functionality
function setupSearch() {
  if (elements.searchBtn) {
    elements.searchBtn.addEventListener('click', performSearch);
  }
  
  elements.searchInputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  });
}

function performSearch() {
  const jobTitle = elements.searchInputs[0].value.toLowerCase().trim();
  const location = elements.searchInputs[1].value.toLowerCase().trim();
  
  if (!jobTitle && !location) {
    showNotification('Please enter a job title or location to search', 'info');
    return;
  }
  
  let filteredJobs = [...appData.jobs, ...appData.mcaJobs];
  
  if (jobTitle) {
    filteredJobs = filteredJobs.filter(job => 
      job.title.toLowerCase().includes(jobTitle) ||
      job.company.toLowerCase().includes(jobTitle) ||
      job.skills.some(skill => skill.toLowerCase().includes(jobTitle)) ||
      job.description.toLowerCase().includes(jobTitle)
    );
  }
  
  if (location) {
    filteredJobs = filteredJobs.filter(job => 
      job.location.toLowerCase().includes(location)
    );
  }
  
  if (elements.featuredJobsGrid) {
    if (filteredJobs.length > 0) {
      elements.featuredJobsGrid.innerHTML = filteredJobs.map(job => createJobCard(job)).join('');
      showNotification(`Found ${filteredJobs.length} jobs matching your search 🎯`, 'success');
      // Hide load more button during search
      if (elements.loadMoreHomeJobs) {
        elements.loadMoreHomeJobs.style.display = 'none';
      }
    } else {
      elements.featuredJobsGrid.innerHTML = `
        <div style="text-align: center; padding: 40px; color: #666; font-size: 18px; grid-column: 1 / -1;">
          <i class="fas fa-search" style="font-size: 48px; margin-bottom: 16px; display: block; color: #ccc;"></i>
          <h3>No jobs found matching your criteria</h3>
          <p>Try adjusting your search terms or browse our categories</p>
        </div>
      `;
      showNotification('No jobs found matching your search criteria', 'info');
    }
  }
  
  showSection('home');
  updateActiveNavLink(document.querySelector('.nav__link[data-section="home"]'));
}

// Filters Setup
function setupFilters() {
  const filters = [elements.experienceFilter, elements.salaryFilter, elements.locationFilter];
  filters.forEach(filter => {
    if (filter) {
      filter.addEventListener('change', applyFilters);
    }
  });
}

function applyFilters() {
  const experienceFilter = elements.experienceFilter?.value || '';
  const salaryFilter = elements.salaryFilter?.value || '';
  const locationFilter = elements.locationFilter?.value || '';
  
  let filteredJobs = appData.jobs.filter(job => job.category === 'Software');
  
  if (experienceFilter) {
    filteredJobs = filteredJobs.filter(job => {
      const experience = job.experience.toLowerCase();
      if (experienceFilter === '0-2') return experience.includes('0') || experience.includes('1') || experience.includes('2');
      if (experienceFilter === '2-5') return experience.includes('2') || experience.includes('3') || experience.includes('4') || experience.includes('5');
      if (experienceFilter === '5+') return experience.includes('5') || experience.includes('6') || experience.includes('7') || experience.includes('8');
      return true;
    });
  }
  
  if (salaryFilter) {
    filteredJobs = filteredJobs.filter(job => {
      const salary = job.salary;
      if (salaryFilter === '0-10') return salary.includes('4') || salary.includes('6') || salary.includes('8');
      if (salaryFilter === '10-20') return salary.includes('10') || salary.includes('12') || salary.includes('15') || salary.includes('18');
      if (salaryFilter === '20+') return salary.includes('25') || salary.includes('35');
      return true;
    });
  }
  
  if (locationFilter) {
    filteredJobs = filteredJobs.filter(job => 
      job.location.toLowerCase().includes(locationFilter.toLowerCase())
    );
  }
  
  if (elements.softwareJobsGrid) {
    if (filteredJobs.length > 0) {
      elements.softwareJobsGrid.innerHTML = filteredJobs.map(job => createJobCard(job)).join('');
      showNotification(`Found ${filteredJobs.length} jobs matching your criteria 📊`, 'success');
    } else {
      elements.softwareJobsGrid.innerHTML = `
        <div style="text-align: center; padding: 40px; color: #666; grid-column: 1 / -1;">
          <i class="fas fa-filter" style="font-size: 48px; margin-bottom: 16px; display: block; color: #ccc;"></i>
          <h3>No jobs found with selected filters</h3>
          <p>Try adjusting your filter criteria</p>
        </div>
      `;
      showNotification('No jobs found matching your filter criteria', 'info');
    }
  }
}

// Professional Notification System
function showNotification(message, type = 'info') {
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  
  const iconMap = {
    success: 'check-circle',
    error: 'exclamation-circle',
    info: 'info-circle',
    warning: 'exclamation-triangle'
  };
  
  notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 12px; font-size: 14px;">
      <i class="fas fa-${iconMap[type]}" style="font-size: 18px;"></i>
      <span style="flex: 1;">${message}</span>
      <button onclick="this.parentElement.parentElement.remove()" 
              style="background: none; border: none; color: #999; font-size: 16px; cursor: pointer; padding: 4px;">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }
  }, 5000);
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (elements.userDropdown && !elements.userDropdown.classList.contains('hidden')) {
    const userButton = document.getElementById('userButton');
    const dropdownContainer = document.querySelector('.user-dropdown-container');
    if (userButton && dropdownContainer && !dropdownContainer.contains(e.target)) {
      elements.userDropdown.classList.add('hidden');
    }
  }
});
