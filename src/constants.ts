import { Group, Sermon, DiocesanEvent, Member } from './types';

export const GROUPS: Group[] = [
  {
    id: 'choir',
    name: 'The Choir',
    tagline: 'Singing praises to the Almighty in hymns and spiritual songs.',
    coordinator: 'Dr. Samuel Okoro',
    contact: '0801-234-5678 | choir@cgk.org',
    leadershipPhoto: 'https://placehold.co/400x400/800000/FFFFFF?text=Dr.+Samuel+Okoro',
    nextMeeting: 'Saturdays at 4:00 PM',
    anniversary: 'December 12th',
  },
  {
    id: 'ayf',
    name: 'Anglican Youth Fellowship',
    tagline: 'Raising a generation of fire for Christ.',
    coordinator: 'Sis. Chioma Adeleke',
    contact: '0802-345-6789 | ayf@cgk.org',
    leadershipPhoto: 'https://placehold.co/400x400/800000/FFFFFF?text=Sis.+Chioma',
    nextMeeting: 'Sundays after Service',
    anniversary: 'June 15th',
  },
  {
    id: 'mca',
    name: "Men's Christian Association",
    tagline: 'Men of integrity, pillars of the faith.',
    coordinator: 'Chief Benson Akpan',
    contact: '0803-456-7890 | mca@cgk.org',
    leadershipPhoto: 'https://placehold.co/400x400/800000/FFFFFF?text=Chief+Benson',
    nextMeeting: 'First Sundays at 7:30 AM',
    anniversary: 'August 20th',
  },
  {
    id: 'mu',
    name: "Mothers' Union",
    tagline: 'Building godly homes and nurturing the future.',
    coordinator: 'Mrs. Abigail Williams',
    contact: '0804-567-8901 | mothers-union@cgk.org',
    leadershipPhoto: 'https://placehold.co/400x400/800000/FFFFFF?text=Mrs.+Abigail',
    nextMeeting: 'Thursdays at 4:30 PM',
    anniversary: 'March 25th',
  },
  {
    id: 'ushers',
    name: 'Ushering & Sidesmen',
    tagline: 'Welcoming you into the presence of God with grace.',
    coordinator: 'Mr. David Ogunkeye',
    contact: '0805-678-9012 | ushers@cgk.org',
    leadershipPhoto: 'https://placehold.co/400x400/800000/FFFFFF?text=Mr.+David',
    nextMeeting: 'Sundays at 6:30 AM',
    anniversary: 'November 10th',
  },
  {
    id: 'media',
    name: 'Technical & Media Team',
    tagline: 'Broadcasting the Gospel to the digital world.',
    coordinator: 'Engr. Victor Eze',
    contact: '0806-789-0123 | media@cgk.org',
    leadershipPhoto: 'https://placehold.co/400x400/800000/FFFFFF?text=Engr.+Victor',
    nextMeeting: 'Wednesdays at 6:00 PM',
    anniversary: 'October 5th',
  }
];

export const SERMONS: Sermon[] = [
  {
    id: '1',
    title: 'The Power of Grace in Trials',
    preacher: 'The Rev. Canon John Doe',
    scripture: '2 Corinthians 12:9',
    date: '2025-05-18',
    duration: '45:20',
    thumbnail: 'https://placehold.co/600x400/800000/FFFFFF?text=Grace+in+Trials',
    category: 'Stewardship',
    series: 'Grace Foundations'
  },
  {
    id: '2',
    title: 'Growing in Divine Knowledge',
    preacher: 'The Ven. Dr. Peter Smith',
    scripture: '2 Peter 3:18',
    date: '2025-05-11',
    duration: '38:15',
    thumbnail: 'https://placehold.co/600x400/800000/FFFFFF?text=Divine+Knowledge',
    category: 'Teaching',
    series: 'The Knowledge Series'
  },
  {
    id: '3',
    title: 'Walking by Faith, Not by Sight',
    preacher: 'The Rev. Mary Johnson',
    scripture: '2 Corinthians 5:7',
    date: '2025-05-04',
    duration: '42:10',
    thumbnail: 'https://placehold.co/600x400/800000/FFFFFF?text=Walk+by+Faith',
    category: 'Faith',
    series: 'Grace Foundations'
  }
];

export const DIOCESAN_EVENTS: DiocesanEvent[] = [
  {
    id: 'e1',
    type: 'Synod',
    name: 'Annual Diocesan Synod',
    date: '2025-06-10',
    location: 'Cathedral of Our Saviour',
    description: 'The supreme governing body of the Diocese meets for its annual session.',
    fee: '₦5,000'
  },
  {
    id: 'e2',
    type: "Bishop's Visit",
    name: 'Confirmation Service & Episcopal Visit',
    date: '2025-07-20',
    location: 'Chapel of Grace and Knowledge',
    description: 'The Lord Bishop visits CGK for confirmation and pastoral engagement.'
  },
  {
    id: 'e3',
    type: 'Diocesan Youth Conference',
    name: 'Ignite 2025',
    date: '2025-08-15',
    location: 'Bishop Court Grounds',
    description: 'Connecting youth across the diocese for a weekend of spiritual fire.',
    fee: '₦2,000'
  }
];

export const MOCK_MEMBERS: Member[] = [
  {
    id: 'CGK-2025-0001',
    firstName: 'Bode',
    middleName: 'Thomas',
    surname: 'Oladipo',
    dob: '1985-04-12',
    gender: 'Male',
    maritalStatus: 'Married',
    phone: '08011223344',
    email: 'bode@example.com',
    address: '12 Grace Avenue, Lagos',
    baptized: true,
    confirmed: true,
    communicant: true,
    homeParish: 'CGK',
    groups: ['MCA', 'Choir'],
    skills: 'Accountancy',
    status: 'Active',
    joinDate: '2025-01-10'
  },
  {
    id: 'CGK-2025-0002',
    firstName: 'Ifeoluwa',
    middleName: 'Mary',
    surname: 'Adeyemi',
    dob: '1998-11-20',
    gender: 'Female',
    maritalStatus: 'Single',
    phone: '08022334455',
    email: 'ife@example.com',
    address: '45 Knowledge Street, Lagos',
    baptized: true,
    confirmed: true,
    communicant: true,
    homeParish: 'Cathedral of St. Paul',
    groups: ['AYF', 'Choir', 'Media'],
    skills: 'Graphic Design',
    status: 'Over-committed',
    joinDate: '2025-02-15'
  },
  {
    id: 'CGK-2025-0003',
    firstName: 'Chukwuma',
    middleName: 'Paul',
    surname: 'Nwachukwu',
    dob: '1970-07-07',
    gender: 'Male',
    maritalStatus: 'Married',
    phone: '08033445566',
    email: 'chuck@example.com',
    address: '88 Faith Road, Lagos',
    baptized: true,
    confirmed: true,
    communicant: true,
    homeParish: 'All Saints Church',
    groups: [],
    skills: 'Legal',
    status: 'Unassigned',
    joinDate: '2025-03-01'
  }
];
