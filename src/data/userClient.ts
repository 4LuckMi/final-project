import type { ClientUser } from "../store/types/userClients";

export const INITIAL_CLIENTS: ClientUser[] = [
  {
    id: '1',
    name: 'PT Teknologi Maju',
    email: 'contact@tekmaju.com',
    company: 'Teknologi Maju',
    phone: '021-555666',
    status: 'Active',
    joinDate: '2023-01-10'
  },
  {
    id: '2',
    name: 'Wedding Organizer Indo',
    email: 'hello@woindo.com',
    company: 'WO Indo',
    phone: '08123456789',
    status: 'Active',
    joinDate: '2023-03-15'
  },
  {
    id: '3',
    name: 'CV Kreatif Digital',
    email: 'info@kreatif.id',
    company: 'Kreatif Digital',
    phone: '08198765432',
    status: 'Inactive',
    joinDate: '2023-05-20'
  }
];