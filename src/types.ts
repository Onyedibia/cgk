export interface Member {
  id: string;
  firstName: string;
  middleName: string;
  surname: string;
  dob: string;
  gender: 'Male' | 'Female';
  maritalStatus: 'Single' | 'Married' | 'Widowed' | 'Divorced';
  phone: string;
  email: string;
  address: string;
  baptized: boolean;
  confirmed: boolean;
  communicant: boolean;
  homeParish: string;
  groups: string[];
  skills: string;
  status: 'Active' | 'Unassigned' | 'Over-committed';
  joinDate: string;
}

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  scripture: string;
  date: string;
  duration: string;
  thumbnail: string;
  category: string;
  series: string;
}

export interface Group {
  id: string;
  name: string;
  tagline: string;
  coordinator: string;
  contact: string;
  leadershipPhoto: string;
  nextMeeting: string;
  anniversary: string;
}

export interface DiocesanEvent {
  id: string;
  type: 'Synod' | "Bishop's Visit" | 'Diocesan Youth Conference' | 'Confirmation Service';
  name: string;
  date: string;
  location: string;
  description: string;
  fee?: string;
}
