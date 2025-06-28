// Mock data for offers
const mockOffers = {
  '1': {
    id: '1',
    title: 'Senior React Developer',
    company: 'Tech Corp Inc.',
    location: 'Remote',
    salary: '$120,000 - $150,000',
    description: 'We are looking for an experienced React developer...',
    skills: ['React', 'TypeScript', 'Redux', 'Node.js'],
    createdAt: '2023-05-15'
  },
  '2': {
    id: '2',
    title: 'UX/UI Designer',
    company: 'Creative Solutions',
    location: 'New York, NY',
    salary: '$90,000 - $110,000',
    description: 'Join our design team to create beautiful interfaces...',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
    createdAt: '2023-06-01'
  }
};

// Mock data for matching profiles
const mockProfiles = {
  '1': [
    {
      id: '101',
      name: 'John Doe',
      title: 'Frontend Developer',
      skills: ['React', 'TypeScript', 'Redux', 'JavaScript'],
      matchScore: 95
    },
    {
      id: '102',
      name: 'Jane Smith',
      title: 'Full Stack Developer',
      skills: ['React', 'Node.js', 'Express', 'MongoDB'],
      matchScore: 85
    },
    {
      id: '103',
      name: 'Alex Johnson',
      title: 'JavaScript Developer',
      skills: ['React', 'JavaScript', 'HTML', 'CSS'],
      matchScore: 75
    }
  ],
  '2': [
    {
      id: '201',
      name: 'Emily Chen',
      title: 'UI Designer',
      skills: ['Figma', 'Adobe XD', 'User Research'],
      matchScore: 92
    },
    {
      id: '202',
      name: 'Michael Brown',
      title: 'UX Researcher',
      skills: ['User Research', 'Prototyping', 'Usability Testing'],
      matchScore: 88
    }
  ]
};

// Mock API functions
export const getOffer = async (id) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (mockOffers[id]) {
    return mockOffers[id];
  } else {
    throw new Error('Offer not found');
  }
};

export const getMatchingProfiles = async (offerId) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  if (mockProfiles[offerId]) {
    return mockProfiles[offerId];
  } else {
    throw new Error('No matching profiles found');
  }
};