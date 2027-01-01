export interface Project {
  title: string;
  problem: string;
  role: string;
  tags: string[];
  live?: string;
  repo?: string;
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

export const projects: Project[] = [];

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
