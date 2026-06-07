export const personal = {
  name: 'Dhvani Desai',
  title: 'Full Stack Developer | Python Developer | AI & NLP Enthusiast',
  email: 'dhvani.desai2014@gmail.com',
  phone: '+91 7863044512',
  linkedin: 'https://www.linkedin.com/in/dhvani-desai-a9106a27b',
  github: 'https://github.com/Dhvani20',
  whatsapp: 'https://wa.me/917863044512?text=Hi%20Dhvani%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  location: 'Bengaluru, India',
  available: true,
  summary: `I'm Dhvani Desai, a passionate Full Stack Developer and AI enthusiast currently pursuing 
  my MSc in Computer Science & IT at Jain University. I love building elegant, functional applications 
  that solve real-world problems at the intersection of software engineering and AI.`,
}

export const skills = [
  {
    category: 'Frontend',
    icon: '🎨',
    color: 'green',
    items: ['HTML5', 'CSS3', 'JavaScript', 'ReactJS'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: 'blue',
    items: ['Python', 'Flask', 'PHP'],
  },
  {
    category: 'Database',
    icon: '🗄️',
    color: 'purple',
    items: ['MySQL', 'MongoDB'],
  },
  {
    category: 'Tools & Cloud',
    icon: '🛠️',
    color: 'pink',
    items: ['Git', 'GitHub', 'VS Code', 'Azure'],
  },
]

export const experience = [
  {
    title: 'Python Developer Intern',
    company: 'Codeverse Weenggs',
    period: 'June 2025 — July 2025',
    description:
      'Developed and maintained Python-based backend systems and automation scripts. Collaborated with the development team to build scalable web applications using Flask. Contributed to database design, API development, and testing pipelines.',
    skills: ['Python', 'Flask', 'MySQL', 'REST APIs'],
  },
]

export const projects = [
  {
    id: '01',
    icon: '🏨',
    title: 'Live Homely Hotel Reservation System',
    shortDescription: 'Full-featured hotel booking platform with real-time availability and room management.',
    description:
      'A full-featured hotel booking platform with real-time availability, user authentication, room management, and complete reservation workflows for a seamless hospitality experience.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'CSS3', 'Bootstrap'],
    gradient: ['#6ee7b7', '#38bdf8'],
    demo: '#',
    github: 'https://github.com/Dhvani20/Hotel-Reservation',
    category: 'Full Stack',
    status: 'completed',
    role: 'Full Stack Dev',
    duration: '2 months',
    teamSize: 'Solo',
    completedAt: '2024',
    features: [
      'Real-time room availability calendar',
      'User authentication & authorization',
      'Online booking & payment flow',
      'Admin dashboard for room management',
      'Email confirmation system',
    ],
  },
  {
    id: '02',
    icon: '💇',
    title: 'Salon Management System',
    shortDescription: 'Comprehensive salon solution with appointments, billing, and client tracking.',
    description:
      'Comprehensive salon management solution with appointment scheduling, staff management, billing, and client tracking — digitizing the complete salon workflow.',
    tech: ['Python', 'Flask', 'MySQL', 'ReactJS'],
    gradient: ['#a78bfa', '#f472b6'],
    demo: '#',
    github: 'https://github.com/Dhvani20',
    category: 'Full Stack',
    status: 'completed',
    role: 'Full Stack Dev',
    duration: '6 weeks',
    teamSize: 'Solo',
    completedAt: '2024',
    features: [
      'Appointment scheduling & calendar',
      'Staff management & shifts',
      'Client profile & history tracking',
      'Billing & invoice generation',
      'Service catalog management',
    ],
  },
  {
    id: '03',
    icon: '📝',
    title: 'Automatic Question Paper Generation Using NLP',
    shortDescription: 'AI-powered exam paper generator using NLP — varied by difficulty and topic.',
    description:
      'An AI-powered system that automatically generates exam question papers from study materials using Natural Language Processing — intelligently varied by difficulty and topic.',
    tech: ['Python', 'NLP', 'Flask', 'NLTK', 'spaCy', 'MySQL'],
    gradient: ['#f472b6', '#a78bfa'],
    demo: '#',
    github: 'https://github.com/Dhvani20/question_paper_system',
    category: 'AI / NLP',
    status: 'completed',
    role: 'AI/NLP Engineer',
    duration: '3 months',
    teamSize: 'Solo',
    completedAt: '2024',
    features: [
      'Automatic question extraction from PDFs',
      'Difficulty-level classification (Easy/Medium/Hard)',
      'Topic-based question filtering',
      'Multiple question types (MCQ, Short, Long)',
      'Exportable to PDF format',
    ],
  },
  {
    id: '04',
    icon: '🌿',
    title: 'Plant Disease Detection System',
    shortDescription: 'Patented AI system using deep learning + CV to detect plant diseases from leaf images.',
    description:
      'A patented AI system using deep learning and computer vision to detect plant diseases from leaf images with high accuracy — empowering farmers with early diagnosis and actionable treatment recommendations.',
    tech: ['Python', 'TensorFlow', 'CNN', 'OpenCV', 'Flask', 'MongoDB'],
    gradient: ['#6ee7b7', '#a78bfa'],
    demo: '#',
    github: 'https://github.com/Dhvani20/plant_disease_app',
    patent: true,
    category: 'AI / ML',
    status: 'patent',
    role: 'ML Engineer',
    duration: '4 months',
    teamSize: 'Team of 2',
    completedAt: '2025',
    features: [
      'CNN-based disease classification (95%+ accuracy)',
      'Real-time leaf image analysis via camera',
      'Detailed treatment recommendations',
      'Supports 38+ plant disease categories',
      'Farmer-friendly mobile-first interface',
    ],
  },
]
