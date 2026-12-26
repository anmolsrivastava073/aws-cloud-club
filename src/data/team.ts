import { Member } from '../types';

export interface TeamSession {
  id: string;                 
  label: string;              
  workingTeamLabel: string;   
  members: Member[];
}

const MEMBERS_2026_27: Member[] = [
  // Core
  { id: '1', name: 'Aabha Rajpal', position: 'Club Captain', category: ['Core'], image: '/people/aabha.png' },
  { id: '2', name: 'Ayush Goyal', position: 'Club Co-Captain', category: ['Core'], image: '/people/ayush.png' },
  { id: '3', name: 'Aanya Singh Saini', position: 'Technical Lead', category: ['Core', 'Technical'], image: '/people/aanya.png' },
  { id: '8', name: 'Anmol Srivastava', position: 'Technical Co-Lead', category: ['Core','Technical'], image: '/people/anmol.png' },
  { id: '9', name: 'Bhargavi Chaudhary', position: 'Technical Co-Lead', category: ['Core','Technical'], image: '/people/bhargavi.png' },
  { id: '4', name: 'Shreyans Chordia', position: 'Event Management Lead', category: ['Core', 'Event Management'], image: '/people/shreyans.png' },
  { id: '10', name: 'Aarush Modi', position: 'Event Management Co-Lead', category: ['Core','Event Management'], image: '/people/aarush.png' },
  { id: '11', name: 'Lavisha Rohra', position: 'Event Management Co-Lead', category: ['Core', 'Event Management'], image: '/people/lavisha.png' },
  { id: '6', name: 'Varun Nevatia', position: 'Finance Lead', category: ['Core', 'Finance'], image: '/people/varun.png' },
  { id: '12', name: 'Aditya Pathak', position: 'Finance Co-Lead', category: ['Core', 'Finance'], image: '/people/adityapathak.png' },
  { id: '20', name: 'Arpita Bhatt', position: 'Finance Co-Lead', category: ['Core', 'Finance'], image: '/people/arpita.png' },
  { id: '7', name: 'Kanav Mathur', position: 'Promotions Lead', category: ['Core', 'Promotions'], image: '/people/kanav.png'},
  { id: '21', name: 'Krish Sanjay', position: 'Promotions Co-Lead', category: ['Core', 'Promotions'], image: '/people/krish.png' },
  { id: '22', name: 'Saisha Arora', position: 'Promotions Co-Lead', category: ['Core', 'Promotions'], image: '/people/saisha.png' },
  { id: '5', name: 'Akhil Prakash', position: 'GDxSM Lead', category: ['Core', 'GDXSM'], image: '/people/akhil.png' },
  { id: '23', name: 'Ananya', position: 'GDxSM Co-Lead', category: ['Core', 'GDXSM'], image: '/people/ananya.png' },
  { id: '24', name: 'Tavishi Singh', position: 'GDxSM Co-Lead', category: ['Core', 'GDXSM'], image: '/people/tavishi.png' },
  { id: '13', name: 'Riya Singh', position: 'Sponsorships & Curation Co-Lead', category: ['Core', 'S&C'], image: '/people/riya.png' },

  // SWT
  { id: '25', name: 'Devanshu Yadav', position: 'Technical SWT Member', category: ['Technical'], image: '/people/devanshu.png' },
  { id: '26', name: 'Eknoor Brar', position: 'Technical SWT Member', category: ['Technical'], image: '/people/eknoor.png' },
  { id: '27', name: 'Ayam Rai', position: 'Technical SWT Member', category: ['Technical'], image: '/people/ayam.png' },
  { id: '19', name: 'Sweera Anand', position: 'Technical SWT Member', category: ['Technical'], image: '/people/sweera.png' },
  { id: '14', name: 'Prerna Vaidya', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/prerna.png' },
  { id: '15', name: 'Shivang Ravindra Pratap Singh', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/shivang.png' },
  { id: '28', name: 'Lakshya Vadera', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/lakshya.png' },
  { id: '29', name: 'Shreyash Kumar', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/shreyashkumar.png' },
  { id: '30', name: 'Monisha Srivastava', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/monisha.png' },
  { id: '31', name: 'Mitul Arora', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/mitul.png' },
  { id: '16', name: 'Samya Tiwari', position: 'Promotions SWT Member', category: ['Promotions'], image: '/people/samya.png' },
  { id: '32', name: 'Ankur Mishra', position: 'GDxSM SWT Member', category: ['GDXSM'], image: '/people/ankur.png' },
  { id: '18', name: 'Pranjal Rai', position: 'GDxSM SWT Member', category: ['GDXSM'], image: '/people/pranjal.png' },
  { id: '17', name: 'Kyna Sehgal', position: 'Sponsorships & Curation SWT Member', category: ['S&C'], image: '/people/kyna.png' },
  { id: '33', name: 'Shreyas Singh', position: 'Sponsorships & Curation SWT Member', category: ['S&C'], image: '/people/shreyas.png' },

  // JWT
  { id: '34', name: 'Aditya Goyal', position: 'Technical JWT Member', category: ['Technical'], image: '/people/adityagoyal.png' },
  { id: '35', name: 'Shreyash Chaturvedi', position: 'Technical JWT Member', category: ['Technical'], image: '/people/shreyashchaturvedi.png' },
  { id: '36', name: 'Manash Sharma', position: 'Technical JWT Member', category: ['Technical'], image: '/people/manash.png' },
  { id: '37', name: 'Aditya Kumar Singh', position: 'Event Management JWT Member', category: ['Event Management'], image: '/people/adityakumarsingh.png' },
  { id: '38', name: 'Ayushi Agarwal', position: 'Event Management JWT Member', category: ['Event Management'], image: '/people/ayushi.png' },
  { id: '39', name: 'Muskan Jain', position: 'Event Management JWT Member', category: ['Event Management'], image: '/people/muskan.png' },
  { id: '40', name: 'Arnav Mittal', position: 'Finance JWT Member', category: ['Finance'], image: '/people/arnav.png' },
  { id: '41', name: 'Divyansh Singh', position: 'Promotions JWT Member', category: ['Promotions'], image: '/people/divyansh.png' },
  { id: '42', name: 'Parth Betai', position: 'Promotions JWT Member', category: ['Promotions'], image: '/people/parth.png' },
  { id: '43', name: 'Mishthi Sharma', position: 'GDxSM JWT Member', category: ['GDXSM'], image: '/people/mishthi.png' },
  { id: '44', name: 'Chaitanya Maken', position: 'GDxSM JWT Member', category: ['GDXSM'], image: '/people/chaitanya.png' },
  { id: '45', name: 'Tanay Vinay Joshi', position: 'Sponsorships & Curation JWT Member', category: ['S&C'], image: '/people/tanay.png' },
];

const MEMBERS_2025_26: Member[] = [
  { id: 's25-1', name: 'Tanima Mishra', position: 'Club Captain', category: ['Core'], image: '/people/tanima.png' },
  { id: 's25-2', name: 'Reetikesh Chaudhary', position: 'Club Co-Captain', category: ['Core'], image: '/people/reetikesh.png' },
  { id: 's25-3', name: 'Saumya Dogra', position: 'Technical Lead', category: ['Core', 'Technical'], image: '/people/saumya.png' },
  { id: 's25-5', name: 'Kasmya Bhatia', position: 'Event Management Lead', category: ['Core', 'Event Management'], image: '/people/kasmya.png' },
  { id: 's25-7', name: 'Shivansh Yadav', position: 'Graphic Design Lead', category: ['Core', 'GDXSM'], image: '/people/shivansh.png' },
  { id: 's25-9', name: 'Hrishiraj Sarmah', position: 'Finance Lead', category: ['Core', 'Finance'], image: '/people/hrishiraj.png' },
  { id: 's25-4', name: 'Zehel Nehil', position: 'Technical Co-Lead', category: ['Core', 'Technical'], image: '/people/zehel.png' },
  { id: 's25-6', name: 'Shreyans Chordia', position: 'Event Management Co-Lead', category: ['Core', 'Event Management'], image: '/people/shreyans.png' },
  { id: 's25-8', name: 'Adarsh', position: 'Graphic Design Co-Lead', category: ['Core', 'GDXSM'], image: '/people/adarsh.png' },
  { id: 's25-10', name: 'Anmol Srivastava', position: 'Technical Team Member', category: ['Technical'], image: '/people/anmol.png' },
  { id: 's25-11', name: 'Shashwat Jindal', position: 'Technical Team Member', category: ['Technical'], image: '/people/shashwat.png' },
  { id: 's25-12', name: 'Dhruv Mittal', position: 'Technical Team Member', category: ['Technical'], image: '/people/dhruv.png' },
  { id: 's25-13', name: 'Vishwaswarup Rath', position: 'Technical Team Member', category: ['Technical'], image: '/people/vishwaswarup.png' },
  { id: 's25-14', name: 'Satyam Jha', position: 'Technical Team Member', category: ['Technical'], image: '/people/satyam.png' },
  { id: 's25-16', name: 'Aditya Raj', position: 'Events Team Member', category: ['Event Management'], image: '/people/aditya.png' },
  { id: 's25-15', name: 'Lavisha Rohra', position: 'Events Team Member', category: ['Event Management'], image: '/people/lavisha.png' },
];

export const TEAM_SESSIONS: TeamSession[] = [
  {
    id: '2026-27',
    label: '2026–27',
    workingTeamLabel: 'Working Team',
    members: MEMBERS_2026_27,
  },
  {
    id: '2025-26',
    label: '2025–26',
    workingTeamLabel: 'Team Members',
    members: MEMBERS_2025_26,
  },
];

export const MEMBERS: Member[] = TEAM_SESSIONS[0].members;