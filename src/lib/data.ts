// Personal Information
export const personalInfo = {
  name: 'Hafiz Syed Sajid Hussain',
  title: 'AI Agentic Expert & Web Developer',
  phone: '0308 4591993',
  email: 'sajidsyedhafizsajidsyed@gmail.com',
  address: 'Village Adlana, Teh Bhawana, Dist Chiniot',
  profileImage: '/sajid.jpeg',
  bio: 'Creating stunning, responsive web applications with cutting-edge technologies and artificial intelligence integration.'
}

// Social Media Links
export const socialLinks = [
  { 
    name: 'Facebook', 
    icon: '📘', 
    href: 'https://facebook.com/hafizsyedsajid', 
    color: 'hover:bg-blue-600',
    username: '@hafizsyedsajid'
  },
  { 
    name: 'WhatsApp', 
    icon: '📱', 
    href: 'https://wa.me/923084591993', 
    color: 'hover:bg-green-600',
    username: '+92 308 4591993'
  },
  { 
    name: 'GitHub', 
    icon: '💻', 
    href: 'https://github.com/hafizsyedsajid', 
    color: 'hover:bg-gray-800',
    username: '@hafizsyedsajid'
  },
  { 
    name: 'LinkedIn', 
    icon: '🔗', 
    href: 'https://linkedin.com/in/hafizsyedsajid', 
    color: 'hover:bg-blue-700',
    username: 'in/hafizsyedsajid'
  },
  { 
    name: 'Vercel', 
    icon: '▲', 
    href: 'https://vercel.com/hafizsyedsajid', 
    color: 'hover:bg-black',
    username: '@hafizsyedsajid'
  },
  { 
    name: 'Twitter', 
    icon: '🐦', 
    href: 'https://twitter.com/hafizsyedsajid', 
    color: 'hover:bg-blue-400',
    username: '@hafizsyedsajid'
  },
]

// Navigation Links
export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Skills', href: '/skills' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Projects', href: '/products' },
  { name: 'Contact', href: '/contact' },
  { name: 'Info', href: '/info' },
  { name: 'Directions', href: '/directions' },
]

// Stats
export const stats = [
  { number: '5+', label: 'Years Experience', icon: '⏳' },
  { number: '50+', label: 'Projects Completed', icon: '🚀' },
  { number: '30+', label: 'Happy Clients', icon: '😊' },
  { number: '100+', label: 'GitHub Stars', icon: '⭐' },
]

// Skills Data
export const skills = {
  expert: [
    { name: 'AI Agent Development', level: 95, icon: '🤖' },
    { name: 'Machine Learning', level: 90, icon: '🧠' },
    { name: 'Natural Language Processing', level: 85, icon: '💬' },
    { name: 'Computer Vision', level: 80, icon: '👁️' },
    { name: 'TensorFlow/PyTorch', level: 85, icon: '🔬' },
  ],
  frontend: [
    { name: 'React/Next.js', level: 95, icon: '⚛️' },
    { name: 'TypeScript', level: 90, icon: '📘' },
    { name: 'Tailwind CSS', level: 95, icon: '🎨' },
    { name: 'Three.js/3D', level: 85, icon: '🖼️' },
    { name: 'Responsive Design', level: 95, icon: '📱' },
  ],
  backend: [
    { name: 'Node.js', level: 90, icon: '🟢' },
    { name: 'Python', level: 95, icon: '🐍' },
    { name: 'APIs', level: 90, icon: '🔌' },
    { name: 'Database Design', level: 85, icon: '🗄️' },
    { name: 'Cloud Services', level: 80, icon: '☁️' },
  ],
  tools: [
    { name: 'Git/GitHub', level: 90, icon: '📂' },
    { name: 'Docker', level: 80, icon: '🐳' },
    { name: 'CI/CD', level: 85, icon: '⚙️' },
    { name: 'Testing', level: 80, icon: '🧪' },
    { name: 'Agile/Scrum', level: 85, icon: '📊' },
  ],
}

// Skill Categories
export const skillCategories = [
  { name: 'AI & Machine Learning', icon: '🤖', skills: skills.expert },
  { name: 'Frontend Development', icon: '🎨', skills: skills.frontend },
  { name: 'Backend Development', icon: '⚙️', skills: skills.backend },
  { name: 'Tools & Technologies', icon: '🛠️', skills: skills.tools },
]

// Additional Technologies
export const additionalTech = [
  'Redux', 'GraphQL', 'MongoDB', 'PostgreSQL', 'Redis',
  'AWS', 'Firebase', 'Jest', 'Webpack', 'Figma',
  'JIRA', 'VS Code', 'Postman', 'Linux', 'Nginx',
  'Docker', 'Kubernetes', 'Jenkins', 'GitLab', 'Vercel'
]

// Testimonials Data
export const testimonials = [
  {
    id: 1,
    name: 'Ahmed Khan',
    role: 'CEO, TechStart',
    content: 'Hafiz Syed Sajid Hussain is an exceptional developer. His AI expertise and web development skills transformed our business. The project was delivered ahead of schedule with outstanding quality.',
    rating: 5,
    image: '/testimonial1.jpg',
    company: 'TechStart Solutions'
  },
  {
    id: 2,
    name: 'Fatima Ali',
    role: 'Product Manager, InnovateTech',
    content: 'Working with Sajid was a game-changer for our company. His attention to detail and innovative solutions using AI integration set our product apart from competitors.',
    rating: 5,
    image: '/testimonial2.jpg',
    company: 'InnovateTech Labs'
  },
  {
    id: 3,
    name: 'Usman Chaudhry',
    role: 'Founder, Digital Solutions',
    content: 'The most talented developer I have ever worked with. His ability to combine cutting-edge AI with stunning web design is unmatched. Highly recommended!',
    rating: 5,
    image: '/testimonial3.jpg',
    company: 'Digital Solutions Inc'
  },
  {
    id: 4,
    name: 'Ayesha Malik',
    role: 'CTO, FutureSoft',
    content: 'Sajid brought our vision to life with his exceptional skills in Next.js and AI. The website he built for us is not just beautiful but also highly functional and performant.',
    rating: 5,
    image: '/testimonial4.jpg',
    company: 'FutureSoft Systems'
  },
  {
    id: 5,
    name: 'Bilal Ahmed',
    role: 'Director, Creative Agency',
    content: 'Outstanding work! Sajid understands modern web development deeply and delivers solutions that exceed expectations. His AI agent implementation was revolutionary.',
    rating: 5,
    image: '/testimonial5.jpg',
    company: 'Creative Digital Agency'
  },
  {
    id: 6,
    name: 'Zara Hussain',
    role: 'Product Lead, AI Solutions',
    content: 'His expertise in AI agents and web development is remarkable. He delivered a complex project with ease and provided valuable insights throughout the development process.',
    rating: 5,
    image: '/testimonial6.jpg',
    company: 'AI Solutions Co'
  },
]

// Projects Data
export const projects = [
  {
    id: 1,
    title: 'AI-Powered Analytics Dashboard',
    description: 'Real-time analytics dashboard with AI predictions and insights using machine learning algorithms.',
    image: '/project1.jpg',
    technologies: ['Next.js', 'Python', 'TensorFlow', 'Tailwind CSS'],
    category: 'AI/ML',
    featured: true,
    link: '#',
    github: '#',
    demo: '#'
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Full-featured e-commerce platform with AI product recommendations and intelligent search.',
    image: '/project2.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Redux'],
    category: 'Web App',
    featured: true,
    link: '#',
    github: '#',
    demo: '#'
  },
  {
    id: 3,
    title: 'AI Chatbot Assistant',
    description: 'Intelligent chatbot using NLP for customer service automation with multi-language support.',
    image: '/project3.jpg',
    technologies: ['Python', 'NLP', 'React', 'FastAPI'],
    category: 'AI/ML',
    featured: true,
    link: '#',
    github: '#',
    demo: '#'
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'Stunning 3D portfolio website with advanced animations and responsive design.',
    image: '/project4.jpg',
    technologies: ['Next.js', 'Three.js', 'Tailwind CSS', 'TypeScript'],
    category: 'Frontend',
    featured: false,
    link: '#',
    github: '#',
    demo: '#'
  },
  {
    id: 5,
    title: 'Task Management System',
    description: 'Collaborative task management tool with real-time updates and AI task prioritization.',
    image: '/project5.jpg',
    technologies: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
    category: 'Web App',
    featured: false,
    link: '#',
    github: '#',
    demo: '#'
  },
  {
    id: 6,
    title: 'Weather Prediction App',
    description: 'Weather application using machine learning for accurate weather predictions.',
    image: '/project6.jpg',
    technologies: ['Python', 'FastAPI', 'React', 'TensorFlow'],
    category: 'AI/ML',
    featured: false,
    link: '#',
    github: '#',
    demo: '#'
  },
]

// Products Data (for product pages)
export const products = [
  {
    id: 1,
    name: 'AI Agent Pro',
    price: 299,
    description: 'Advanced AI agent for business automation',
    category: 'Software',
    image: '/product1.jpg',
    rating: 4.8,
    inStock: true
  },
  {
    id: 2,
    name: 'Web Development Suite',
    price: 199,
    description: 'Complete web development toolkit',
    category: 'Software',
    image: '/product2.jpg',
    rating: 4.9,
    inStock: true
  },
  {
    id: 3,
    name: 'AI Consulting Package',
    price: 499,
    description: 'Expert AI consulting and implementation',
    category: 'Service',
    image: '/product3.jpg',
    rating: 5.0,
    inStock: true
  },
]

// Cart Data (initial state)
export const initialCart = {
  items: [],
  total: 0,
  itemCount: 0
}

// Directions/Locations
export const locations = [
  {
    name: 'Main Office',
    address: 'Village Adlana, Teh Bhawana, Dist Chiniot',
    phone: '0308 4591993',
    email: 'sajidsyedhafizsajidsyed@gmail.com',
    hours: 'Mon-Fri: 9AM - 6PM',
    coordinates: { lat: 31.5820, lng: 72.9524 }
  }
]

// FAQ Data
export const faqs = [
  {
    question: 'What services do you offer?',
    answer: 'I offer AI agent development, web development, consulting services, and custom software solutions.'
  },
  {
    question: 'What is your development process?',
    answer: 'I follow an agile methodology with regular updates, feedback sessions, and iterative improvements.'
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on complexity, but most projects take 4-12 weeks from start to finish.'
  },
  {
    question: 'Do you provide ongoing support?',
    answer: 'Yes, I offer maintenance and support packages for all projects after completion.'
  }
]

// Blog/News Data
export const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Web Development',
    excerpt: 'Exploring how artificial intelligence is shaping the future of web applications...',
    date: '2024-01-15',
    author: 'Hafiz Syed Sajid Hussain',
    image: '/blog1.jpg',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Getting Started with Next.js 14',
    excerpt: 'A comprehensive guide to building modern web applications with Next.js...',
    date: '2024-01-10',
    author: 'Hafiz Syed Sajid Hussain',
    image: '/blog2.jpg',
    readTime: '8 min read'
  },
  {
    id: 3,
    title: 'AI Agents: Revolutionizing Business',
    excerpt: 'How AI agents are transforming business operations and customer service...',
    date: '2024-01-05',
    author: 'Hafiz Syed Sajid Hussain',
    image: '/blog3.jpg',
    readTime: '6 min read'
  },
]

// Services Data
export const services = [
  {
    title: 'AI Agent Development',
    description: 'Custom AI agents for business automation and intelligent decision-making.',
    icon: '🤖',
    features: ['Natural Language Processing', 'Machine Learning Models', 'Automation Workflows']
  },
  {
    title: 'Web Development',
    description: 'Modern, responsive web applications using cutting-edge technologies.',
    icon: '💻',
    features: ['React/Next.js', 'TypeScript', 'Tailwind CSS', 'Progressive Web Apps']
  },
  {
    title: 'AI Consulting',
    description: 'Expert advice on implementing AI solutions in your business.',
    icon: '📊',
    features: ['Strategy Development', 'Technology Selection', 'Implementation Planning']
  },
  {
    title: 'Custom Software',
    description: 'Tailored software solutions to meet your specific business needs.',
    icon: '⚙️',
    features: ['Requirement Analysis', 'Custom Development', 'Integration', 'Maintenance']
  },
]

// Achievement Badges
export const achievements = [
  { title: 'AI Specialist', icon: '🏆', year: '2024' },
  { title: 'Next.js Expert', icon: '⭐', year: '2023' },
  { title: 'Top Rated Developer', icon: '🎯', year: '2023' },
  { title: 'Innovation Award', icon: '🏅', year: '2022' },
]

// Export all data as default object
const data = {
  personalInfo,
  socialLinks,
  navLinks,
  stats,
  skills,
  skillCategories,
  additionalTech,
  testimonials,
  projects,
  products,
  initialCart,
  locations,
  faqs,
  blogPosts,
  services,
  achievements
}

export default data