export interface ClientUser {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  status: 'Active' | 'Inactive';
  joinDate: string;
}