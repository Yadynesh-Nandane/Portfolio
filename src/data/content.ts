export interface Project {
  title: string;
  period: string;
  problem: string;
  role: string;
  result: string;
  tags: string[];
  live?: string;
  repo?: string;
  note?: string;
}

export interface Experience {
  period: string;
  title: string;
  company: string;
  points: string[];
}

export interface Education {
  period: string;
  degree: string;
  school: string;
}

export const profile = {
  name: 'Yadynesh Nandane',
  role: 'Full Stack Developer',
  headline: 'I build web products end to end.',
  intro: 'Full stack developer with 5+ years of experience in React, Node.js and Python.',
  email: 'yadyneshnandane2734@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yadynesh-nandane-341a53166/',
  github: 'https://github.com/Yadynesh-Nandane',
  location: 'Pune, Maharashtra, India',
};

export const skills: Record<string, string[]> = {
  Frontend: ['React', 'JavaScript', 'HTML & CSS'],
  Backedn: ['Node.js', 'Express', 'Python', 'REST APIs'],
  Database: ['MongoDB'],
  Cloud: [
    'AWS Lambda',
    'API Gateway',
    'Amazon Connect',
    'CloudFormation',
    'Amazon Lex',
    'AWS S3',
    'AWS DynamoDB',
  ],
  Tools: ['Git', 'GitHub', 'Vercel'],
};

export const projects: Project[] = [
  {
    title: 'Chatter: real-time chat web app',
    period: 'jul 2025 - Present',
    problem: 'Gives people one web app for instant messaging, audio calls and video conferencing.',
    role: 'Designed and built it end to end: React frontend, Node.js and Express backend, MongoDB schema, real-time messaging with Socket.IO, calls with WebRTC, and JWT login with bcrypt.',
    result: 'Live on Vercel with an automated CI/CD pipeline.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'WebRTC'],
    live: 'https://chatter-frontend-five.vercel.app/',
    repo: 'https://github.com/Yadynesh-Nandane/Chatter',
  },
  {
    title: 'Amazon Connect statistical dashboard',
    period: 'Nov 2023 - Nov 2024',
    problem:
      'Contact-centre supervisors needed live visibility into call valumes, service levels, queues and agent status.',
    role: 'Built the React charts, filters and KPIs, the Node and Express APIs that fetch, transform and display metrics on statistical dashboard, and AWS Lambda that processes live contact-centre data.',
    result:
      'Supervisors monitor call volumes, service levels and agent statuses live in one dashboard.',
    tags: ['React', 'Node.js', 'Express', 'Amazon Connect', 'Lambda'],
    note: 'Client work at Tech Mahindra. Source code is private',
  },
  {
    title: 'IVR application with WhatsApp integration',
    period: 'Apr 2025 - Present',
    problem:
      'Extends an IVR-based contact-centre application so customers can also be served on messaging platforms such as WhatsApp.',
    role: 'Write the business logic in Node.js Lambda functions on Amazon Connect and API Gateway, and integrate the WhatsApp platform.',
    result: 'Ongoing work.',
    tags: ['Node.js', 'Amazon Connect', 'API Gateway', 'Lambda'],
    note: 'Client work at Tech Mahindra. Source code is private',
  },
  {
    title: 'This portfolio',
    period: 'Nov 2026 - Present',
    problem: 'Recruiters need one fast place to see my skills, projects and resume.',
    role: 'Designed and built it myself with React and TypeScript, and ran it like a product: GitHub issues and project board, pull requests with required CI checks, a dev and main branch model, and versioned releases.',
    result:
      'Live on Vercel. Every change passes automated format, lint, type and build checks before it reaches the live site',
    tags: ['React', 'TypeScript', 'Vite', 'GitHub Actions', 'Vercel'],
    live: 'https://portfolio-green-pi-68.vercel.app/',
    repo: 'https://github.com/Yadynesh-Nandane/Portfolio',
  },
];

export const experience: Experience[] = [
  {
    period: 'Apr 2025 - Present',
    title: 'Software Engineer',
    company: 'Tech Mahindra',
    points: [],
  },

  {
    period: 'Dec 2021 - May 2025',
    title: 'Associate Software Engineer',
    company: 'Tech Mahindra',
    points: [],
  },
];

export const education: Education[] = [
  {
    period: '2018 - 2021',
    degree: 'BE, Information Technology',
    school: 'Vidyalankar Institute of Technology',
  },

  {
    period: '2015 - 2018',
    degree: 'Diploma - Computer Engineering',
    school: 'Government Polytechnic',
  },
];
