import { Project, Experience, Education, SkillCategory, Certification } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const PROFILE = {
  name: "Namrata Mahendra Harke",
  title: "AI Researcher • Machine Learning Engineer • Software Developer",
  tagline: "Building intelligent systems through machine learning, generative models, and human–robot interaction.",
  bio: "I am an AI Researcher in training with a strong background in Software Engineering, Machine Learning, and Deep Learning. I’m currently pursuing an MSc in Artificial Intelligence at the University of Sheffield. Previously, I worked as a Senior Software Developer at Persistent Systems, contributing to backend design, scalability improvements, and mentoring engineering teams. My research interests include Computer Vision, Generative Models, Statistical Learning, and Human–Robot Interaction. I enjoy building intelligent systems that combine analytical rigor with creative exploration.",
  email: "namrataharkenam@gmail.com",
  phone: "+44 7553 993653",
  linkedin: "https://www.linkedin.com/in/namrata-harke-70828b1ab/"
};

export const RESEARCH_INTERESTS = [
  "Affective Robotics: Motion-to-motion translation using CycleGAN",
  "Generative Models",
  "Deep Learning",
  "Computer Vision",
  "Human–Robot Interaction"
];

export const SKILLS: SkillCategory[] = [
  {
    title: "AI & ML",
    skills: ["Deep Learning", "Generative Models", "Computer Vision", "Data Science", "Statistical Analysis"]
  },
  {
    title: "Programming",
    skills: ["Python", "Java", "C++", "JavaScript"]
  },
  {
    title: "Tools & Frameworks",
    skills: [".NET", "SQL", "OpenCV", "Git", "HTML", "CSS"]
  },
  {
    title: "Cloud & IoT",
    skills: ["Microsoft Azure (AZ-900)", "AWS Cloud Practitioner", "BoltIoT"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Affective Robot Movement using CycleGAN',
    description: 'Developed a generative CycleGAN model to translate human motion data into expressive robotic movement. Explored affective robotics and motion-to-motion translation for more naturalistic robot behavior.',
    tags: ['Python', 'CycleGAN', 'Deep Learning', 'Computer Vision'],
    category: 'AI/ML',
    githubUrl: '#',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Face Detection Door System',
    description: 'Built a real-time secure door access system using Python, OpenCV, and Haar Cascade Classifiers. Detects and verifies user faces before triggering automated door unlock.',
    tags: ['Python', 'OpenCV', 'Haar Cascades'],
    category: 'AI/ML',
    githubUrl: '#',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Smartknower AI Internship Projects',
    description: 'Implemented supervised and unsupervised ML models involving classification, clustering, feature selection, preprocessing, and model optimization.',
    tags: ['Python', 'Scikit-learn', 'ML Algorithms'],
    category: 'AI/ML',
    githubUrl: '#',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'IoT + ML Predictive Analytics',
    description: 'Integrated IoT sensors with ML pipelines to capture real-time data and produce predictive analytics. Created alerts, preprocessing flows, and dashboards.',
    tags: ['BoltIoT', 'Python', 'ML Models', 'Sensors'],
    category: 'IoT',
    githubUrl: '#',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=800&auto=format&fit=crop'
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: '1',
    role: 'Senior Software Developer',
    company: 'Persistent Systems Ltd.',
    period: '2023 - 2025',
    description: [
      'Led backend development using .NET & SQL.',
      'Improved system scalability & performance for enterprise applications.',
      'Mentored junior engineers and conducted code reviews.',
      'Contributed to architecture and high-level design discussions.'
    ]
  },
  {
    id: '2',
    role: 'Software Engineer',
    company: 'Persistent Systems Ltd.',
    period: '2022 - 2023',
    description: [
      'Supported enterprise software through full SDLC.',
      'Contributed to design, coding, testing, and deployment of features.'
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: '1',
    degree: 'MSc Artificial Intelligence',
    institution: 'University of Sheffield',
    details: 'Current'
  },
  {
    id: '2',
    degree: 'B.E. Computer Science',
    institution: 'Dr. D.Y. Patil School of Engineering',
    details: 'GPA: 9.34'
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: '1',
    name: 'Microsoft Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft'
  },
  {
    id: '2',
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services'
  },
  {
    id: '3',
    name: 'Python for Everybody Specialization',
    issuer: 'University of Michigan'
  }
];

// Placeholder for profile image - User should replace URL
export const PROFILE_IMAGE = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800";