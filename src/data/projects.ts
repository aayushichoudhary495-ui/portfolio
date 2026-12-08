import { Project } from '../contexts/ProjectContext';
import whatsapp1 from "../assets/images/Projects/Whatsapp1.png"
import whatsapp2 from "../assets/images/Projects/Whatsapp2.png"
import whatsapp3 from "../assets/images/Projects/Whatsapp3.png"
import Netflex1 from "../assets/images/Projects/Netflex1.png"
import Netflex2 from "../assets/images/Projects/Netflex2.png"
import Netflex3 from "../assets/images/Projects/Netflex3.png"
import Netflex4 from "../assets/images/Projects/Netflex4.png"
import Netflex5 from "../assets/images/Projects/Netflex5.png"
import Netflex6 from "../assets/images/Projects/Netflex6.png"
import Netflex7 from "../assets/images/Projects/Netflex7.png"
import NextStepPro1 from "../assets/images/Projects/NextStepPro1.jpg"

export const projectsData: Project[] = [
  {
    id: 'whatsapp-clone',
    title: 'Whatsapp Clone',
    description: 'A full-stack chat application built with React, Node.js, and Firebase. Features include real-time messaging, group chats, media sharing, status updates, push notifications, and user authentication. The app supports responsive design for both mobile and desktop, ensuring seamless communication.',
    shortDescription: 'Full-stack chat app with React, Node.js, and Firebase',
    techStack: ['React', 'Node.js', 'Firebase', 'Redux', 'Tailwind CSS', 'Socket.io'],
    category: 'Web Development',
    year: 2025,
    image: whatsapp1,
    images: [
      whatsapp1,
      whatsapp2,
      whatsapp3
    ],
    liveUrl: 'https://whats-app-clone-2-smoky.vercel.app/',
    challenges: 'Implementing real-time messaging with Socket.io, ensuring message synchronization across devices, managing media uploads efficiently, and handling user authentication securely with Firebase.',
    role: 'Full-stack Developer',
    featured: true
  }
  ,
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    description: 'A responsive frontend Netflix clone built with React, fetching movie and TV show data from the TMDB API. Features include dynamic browsing, search functionality, genre-based filtering, responsive UI, and smooth animations for an immersive streaming experience.',
    shortDescription: 'Frontend Netflix clone with React & TMDB API integration',
    techStack: ['React', 'TMDB API', 'Tailwind CSS', 'React Router'],
    category: 'Web Development',
    year: 2026,
    image: Netflex3,
    images: [
      Netflex1,
      Netflex2,
      Netflex3,
      Netflex4,
      Netflex5,
      Netflex6,
      Netflex7,
    ],
    challenges: 'Integrating TMDB API efficiently, managing state for dynamic content rendering, and ensuring fully responsive UI across devices.',
    role: 'Frontend Developer',
    featured: true
  }
  ,
  {
    id: 'nextstep-pro',
    title: 'NextStep Pro',
    description: 'An AI-powered career coach app built with Next.js, Prisma, Clerk authentication, and the Gemini API. Delivers personalized industry insights, AI-generated cover letters, and AI-driven mock interviews, with email/password and Google sign-in handled through Clerk and a SQLite database managed via Prisma.',
    shortDescription: 'AI-powered career coach with industry insights, cover letters, and mock interviews',
    techStack: ['Next.js', 'Prisma', 'Clerk', 'Gemini API', 'Tailwind CSS', 'Radix UI'],
    category: 'Web Development',
    year: 2026,
    image: NextStepPro1,
    images: [
      NextStepPro1
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/aayushichoudhary495-ui/nextsteppro',
    challenges: 'Integrating the Gemini API to generate reliable, context-aware industry insights and interview questions, wiring up Clerk authentication alongside a Prisma-managed database, and keeping AI-generated content consistent and well-formatted across cover letters and mock interviews.',
    role: 'Full-stack Developer',
    featured: true
  }

];

