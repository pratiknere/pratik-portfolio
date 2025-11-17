import { PersonalProject } from "src/app/models/portfolio.interface";

export const MY_PORTFOLIO_PROJECTS : PersonalProject[] = [
  {
    id: '101',
    title: 'TaskFlow – Team Task Management App',
    tags: ['Angular', 'RxJS', 'Material', 'Node.js'],
    description:
      'A Trello-style task management web app with drag-and-drop boards, real-time updates, filters, and user roles. Built with Angular standalone components and RxJS state handling.',
    url: '',
    repo: 'https://github.com/pratiknere/taskflow',
  },
  {
    id: '102',
    title: 'FitTrack – Fitness & Diet Planner',
    tags: ['React', 'Typescript', 'Tailwind', 'Firebase'],
    description:
      'A fitness tracking dashboard where users can log workouts, calculate macros, track calories, and visualize progress with charts. Includes authentication and cloud storage.',
    url: '',
    repo: 'https://github.com/pratiknere/fittrack',
  },
  {
    id: '103',
    title: 'HotelHub – Mini Hotel Booking System',
    tags: ['Angular', 'Bootstrap', 'REST APIs'],
    description:
      'A hotel booking mini-platform featuring room listing, filters, pagination, booking flow, and admin dashboard. Demonstrates real-world domain experience aligned with hotel systems.',
    url: '',
    repo: 'https://github.com/pratiknere/hotelhub',
  },
  {
    id: '104',
    title: 'DevHire – Job Search & Resume Builder',
    tags: ['React', 'Tailwind', 'Express.js', 'MongoDB'],
    description:
      'A job search portal where candidates can generate ATS-friendly resumes, search jobs by skill, and save profiles. Focused on full-stack capabilities and recruiter-facing features.',
    url: '',
    repo: 'https://github.com/pratiknere/devhire',
  }
];
