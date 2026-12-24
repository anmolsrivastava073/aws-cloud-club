import { Member } from '../types';

export interface TeamSession {
  id: string;                 
  label: string;              
  workingTeamLabel: string;   
  members: Member[];
}

const MEMBERS_2026_27: Member[] = [
  { id: 's26-1', name: 'Tanima Mishra', position: 'Club Captain', category: ['Core'], image: '/people/tanima.png' },
  { id: 's26-2', name: 'Reetikesh Chaudhary', position: 'Club Co-Captain', category: ['Core'], image: '/people/reetikesh.png' },
  { id: 's26-3', name: 'Saumya Dogra', position: 'Technical Lead', category: ['Core', 'Technical'], image: '/people/saumya.png' },
  { id: 's26-5', name: 'Kasmya Bhatia', position: 'Event Management Lead', category: ['Core', 'Event Management'], image: '/people/kasmya.png' },
  { id: 's26-7', name: 'Shivansh Yadav', position: 'Graphic Design Lead', category: ['Core', 'GDXSM'], image: '/people/shivansh.png' },
  { id: 's26-9', name: 'Hrishiraj Sarmah', position: 'Finance Lead', category: ['Core', 'Finance'], image: '/people/hrishiraj.png' },
  { id: 's26-4', name: 'Zehel Nehil', position: 'Technical Co-Lead', category: ['Core', 'Technical'], image: '/people/zehel.png' },
  { id: 's26-6', name: 'Shreyans Chordia', position: 'Event Management Co-Lead', category: ['Core', 'Event Management'], image: '/people/shreyans.png' },
  { id: 's26-8', name: 'Adarsh', position: 'Graphic Design Co-Lead', category: ['Core', 'GDXSM'], image: '/people/adarsh.png' },
  { id: 's26-10', name: 'Anmol Srivastava', position: 'Technical Team Member', category: ['Technical'], image: '/people/anmol.png' },
  { id: 's26-11', name: 'Shashwat Jindal', position: 'Technical Team Member', category: ['Technical'], image: '/people/shashwat.png' },
  { id: 's26-12', name: 'Dhruv Mittal', position: 'Technical Team Member', category: ['Technical'], image: '/people/dhruv.png' },
  { id: 's26-13', name: 'Vishwaswarup Rath', position: 'Technical Team Member', category: ['Technical'], image: '/people/vishwaswarup.png' },
  { id: 's26-14', name: 'Satyam Jha', position: 'Technical Team Member', category: ['Technical'], image: '/people/satyam.png' },
  { id: 's26-14', name: 'Aditya Raj', position: 'Events Team Member', category: ['Event Management'], image: '/people/aditya.png' },
  { id: 's26-15', name: 'Lavisha Rohra', position: 'Events Team Member', category: ['Event Management'], image: '/people/lavisha.png' },
];

const MEMBERS_2025_26: Member[] = [
  { id: '1', name: 'Aabha Rajpal', position: 'Club Captain', category: ['Core'], image: '/people/aabha.png' },
  { id: '2', name: 'Ayush Goyal', position: 'Club Co-Captain', category: ['Core'], image: '/people/ayush.png' },
  { id: '3', name: 'Aanya Singh Saini', position: 'Technical Lead', category: ['Core', 'Technical'], image: '/people/aanya.png' },
  { id: '5', name: 'Shreyans Chordia', position: 'Event Management Lead', category: ['Core', 'Event Management'], image: '/people/shreyans.png' },
  { id: '6', name: 'Lavisha Rohra', position: 'Event Management Co-Lead', category: ['Core', 'Event Management'], image: '/people/lavisha.png' },
  { id: '7', name: 'Akhil Prakash', position: 'Social Media Lead', category: ['Core', 'GDXSM'], image: '/people/akhil.png' },
  { id: '8', name: 'Praneel Kapoor', position: 'Graphic Design Lead', category: ['Core', 'GDXSM'], image: '/people/praneel.png' },
  { id: '9', name: 'Varun Nevatia', position: 'Finance Lead', category: ['Core', 'Finance'], image: '/people/varun.png' },
  { id: '10', name: 'Aditya Pathak', position: 'Finance Co-Lead', category: ['Core', 'Finance'], image: '/people/adityapathak.png' },
  { id: '11', name: 'Anmol Srivastava', position: 'Technical SWT Member', category: ['Technical'], image: '/people/anmol.png' },
  { id: '12', name: 'Bhargavi Chaudhary', position: 'Technical SWT Member', category: ['Technical'], image: '/people/bhargavi.png' },
  { id: '13', name: 'Satyam Jha', position: 'Technical SWT Member', category: ['Technical'], image: '/people/satyam.png' },
  { id: '14', name: 'Prerna Vaidya', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/prerna.png' },
  { id: '15', name: 'Aarush Modi', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/aarush.png' },
  { id: '16', name: 'Shivang Ravindra Pratap Singh', position: 'Event Management SWT Member', category: ['Event Management'], image: '/people/shivang.png' },
  { id: '17', name: 'Lakshita Annapareddy', position: 'GDXSM SWT Member', category: ['GDXSM'], image: '/people/lakshita.png' },
  { id: '19', name: 'Shivansh Yadav', position: 'GDXSM SWT Member', category: ['GDXSM'], image: '/people/shivansh.png' },
];

export const TEAM_SESSIONS: TeamSession[] = [
  {
    id: '2026-27',
    label: '2026–27',
    workingTeamLabel: 'Senior Working team',
    members: MEMBERS_2025_26,   
  },
  {
    id: '2025-26',
    label: '2025–26',
    workingTeamLabel: 'Team Members',
    members: MEMBERS_2026_27,   
  },
];

export const MEMBERS: Member[] = TEAM_SESSIONS[0].members;

