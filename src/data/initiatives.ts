import { SITE_CONFIG } from './config';

export { SITE_CONFIG };
export const COMMUNITY_LINK = SITE_CONFIG.links.whatsapp;

export interface DeckCard {
  id: string;
  num: string;
  title: string;
  caption: string;
  image: string;
}

export const DECK_CARDS: DeckCard[] = [
  {
    id: 'workshops',
    num: '01',
    title: 'Hands-on Workshops',
    caption:
      'Guided coding sessions in campus lecture halls to configure AWS environments and deploy real apps.',
    image: '/images/img3.jpg',
  },
  {
    id: 'speakers',
    num: '02',
    title: 'Invited AWS Professionals',
    caption:
      'Learn directly from AWS Developer Advocates, Community Builders, and working cloud architects.',
    image: '/images/Pawansharmaspeaking.png',
  },
  {
    id: 'qa',
    num: '03',
    title: 'Interactive Live Demos',
    caption:
      'Ask questions live, join cloud quizzes, and explore how real-world systems scale on AWS.',
    image: '/images/img2.jpg',
  },
  {
    id: 'hackathons',
    num: '04',
    title: 'Projects & Study Jams',
    caption:
      'Collaborate across branches on hackathons, cloud projects, and AWS certification study jams.',
    image: '/images/cloudquestimg1.png',
  },
  {
    id: 'mentorship',
    num: '05',
    title: 'Mentorship & Open Access',
    caption:
      'Open to every MUJ student across all years and branches, with all workshops and sessions free.',
    image: '/images/aws-launch-event.jpeg',
  },
  {
    id: 'deploy',
    num: '06',
    title: 'Localhost to Cloud Host',
    caption:
      'Go from writing your first backend endpoint to deploying live, scalable applications on AWS.',
    image: '/images/img1.jpg',
  },
  {
    id: 'careers',
    num: '07',
    title: 'Career Talks & Quizzes',
    caption:
      'Placement insights, real-world architecture breakdowns, and interactive cloud quiz rounds with goodies.',
    image: '/images/cloudquestimg2.png',
  },
  {
    id: 'community',
    num: '08',
    title: 'A Builder Community',
    caption:
      'Connect with fellow student developers, domain leads, and mentors building together at MUJ.',
    image: '/images/aws-launchevent-members.jpeg',
  },
];

