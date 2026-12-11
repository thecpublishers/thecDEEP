export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  summary: string;
  initials: string;
  imagePlaceholder: boolean;
};

export const team: TeamMember[] = [
  {
    id: 'paul-elijah',
    name: 'Paul Areneshi Elijah',
    role: 'Founder & Chief Executive Officer',
    image: '/images/team/paul-elijah.jpg',
    imageAlt: 'Photograph of Paul Areneshi Elijah, Founder and CEO of Thec Writers & Publishers.',
    summary:
      'Leads the company’s publishing vision, author relationships, and long-term direction.',
    initials: 'PAE',
    imagePlaceholder: false,
  },
  {
    id: 'joshua-caleb-mechi',
    name: 'Joshua Caleb Mechi',
    role: 'Human Resources',
    image: '/images/team/joshua-caleb-mechi.jpg',
    imageAlt: 'Photograph of Joshua Caleb Mechi, Human Resources at Thec Writers & Publishers.',
    summary:
      'Supports recruitment, people operations, and the working culture of the publishing team.',
    initials: 'JM',
    imagePlaceholder: false,
  },
  {
    id: 'dominion-effiong-ubong',
    name: 'Dominion Effiong Ubong',
    role: 'Team Member',
    image: '/images/team/dominion-effiong-ubong.jpg',
    imageAlt: 'Photograph of Dominion Effiong Ubong, a member of Thec Writers & Publishers.',
    summary: 'Contributes to the work of Thec Writers & Publishers and our commitment to empowering African ideas.',
    initials: 'DU',
    imagePlaceholder: false,
  },
  {
    id: 'nana-emmanuel',
    name: 'Nana Emmanuel',
    role: 'Team Member',
    image: '/images/team/nana-emmanuel.jpg',
    imageAlt: 'Photograph of Nana Emmanuel, a member of Thec Writers & Publishers.',
    summary: 'Contributes to the work of Thec Writers & Publishers and our commitment to empowering African ideas.',
    initials: 'NE',
    imagePlaceholder: false,
  },
  {
    id: 'victor-oshionebo',
    name: 'Victor Oshionebo',
    role: 'Team Member',
    image: '/images/team/victor-oshionebo.jpg',
    imageAlt: 'Photograph of Victor Oshionebo, a member of Thec Writers & Publishers.',
    summary: 'Contributes to the work of Thec Writers & Publishers and our commitment to empowering African ideas.',
    initials: 'VO',
    imagePlaceholder: false,
  },
];

export const companyValues = [
  {
    title: 'Growth Mindset',
    text: 'We stay open to learning, feedback, new ideas, and better ways of serving authors and readers.',
  },
  {
    title: 'SMARD (Smart & Hard Work)',
    text: 'We combine thoughtful decisions with consistent effort, discipline, and a strong work ethic.',
  },
  {
    title: 'Result Orientation',
    text: 'We focus on meaningful outcomes, clear goals, and work that creates measurable value.',
  },
  {
    title: 'Excellence',
    text: 'We pursue high professional standards and give careful attention to every stage of the publishing process.',
  },
  {
    title: 'Righteousness',
    text: 'We act with integrity, fairness, honesty, and respect in our decisions and relationships.',
  },
] as const;

export const mission = {
  statement: 'To Empower the African Ideas',
  supporting:
    'We are committed to helping African ideas find expression, reach readers, and make a meaningful contribution through publishing.',
  vision:
    'Our vision is to become a leading voice in Africa’s publishing landscape, capturing 15% market share by 2030.',
  ethos:
    'This vision guides our ambition to grow our reach, strengthen the quality of our publishing work, and serve authors and readers across the continent.',
} as const;
