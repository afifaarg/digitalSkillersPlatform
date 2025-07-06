// mockApi.js
export const getOffer = async (id) => {
  return {
    id,
    title: "Frontend Developer for React App",
    status: "active",
    scope: "ongoing",
    duration: 12,
    grade: "intermediate",
    budgetType: "hourly",
    budget: 30,
    createdAt: "2024-06-01T12:00:00Z",
    skills: ["React", "JavaScript", "HTML", "CSS", "API Integration"],
    description: `We are looking for a skilled frontend developer to build and maintain a modern React application.

Responsibilities:
- Implement UI components using React and TailwindCSS.
- Collaborate with backend developers.
- Optimize for performance and accessibility.

Must have:
- At least 2 years of React experience.
- Good understanding of REST APIs.
- Familiarity with Git.

Nice to have:
- Experience with Redux or Zustand.
- Familiarity with testing libraries like Jest or Cypress.`,
    attachments: [
      {
        name: "project-specifications.pdf",
        size: 1048576, // 1 MB in bytes
        url: "/files/project-specifications.pdf"
      },
      {
        name: "wireframes.png",
        size: 512000, // 500 KB in bytes
        url: "/files/wireframes.png"
      }
    ]
  };
};

export const getMatchingProfiles = async (offerId) => {
  return [
    {
      id: "p1",
      name: "Sami Khaled",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      matchScore: 87,
      skills: ["React", "JavaScript", "Redux", "TailwindCSS", "Jest"]
    },
    {
      id: "p2",
      name: "Lina Zahra",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
      matchScore: 75,
      skills: ["HTML", "CSS", "React", "REST API", "Git"]
    },
    {
      id: "p3",
      name: "Youssef Belkacem",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
      matchScore: 92,
      skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "GraphQL"]
    }
  ];
};
