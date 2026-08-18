// Mock data layer — mirrors the shapes described in the NextGen Hub PRD
// (Section 6: Opportunity Discovery, Skill Development, Interview Prep).
// Swap these for real API calls once Module 4/5 (scraper + matching engine)
// are live per the Web Implementation Plan.

export const companies = [
  { name: 'Google', color: '#8ab4f8' },
  { name: 'Amazon', color: '#f7ca57' },
  { name: 'Microsoft', color: '#7fba00' },
  { name: 'IBM', color: '#6cabff' },
  { name: 'Deloitte', color: '#86bc25' },
  { name: 'Lumina', color: '#d1bcff' },
]

export const jobs = [
  {
    id: 'j1',
    role: 'Senior Frontend Engineer',
    company: 'Lumina',
    location: 'Remote',
    type: 'Internship',
    match: 92,
    missing: ['GraphQL'],
    postedAgo: '2h ago',
    deadline: 'Aug 20, 2026',
    stage: 'Application & Screening',
  },
  {
    id: 'j2',
    role: 'SDE Intern',
    company: 'Amazon',
    location: 'Islamabad, PK',
    type: 'Internship',
    match: 78,
    missing: ['System Design', 'Leadership Principles'],
    postedAgo: '5h ago',
    deadline: 'Sep 1, 2026',
    stage: 'Discovery',
  },
  {
    id: 'j3',
    role: 'AI/ML New Grad',
    company: 'Google',
    location: 'Hybrid · Lahore, PK',
    type: 'Full-time',
    match: 65,
    missing: ['Vector Databases', 'Prompt Engineering'],
    postedAgo: '1d ago',
    deadline: 'Sep 15, 2026',
    stage: 'Skill Building',
  },
  {
    id: 'j4',
    role: 'Cloud Engineer Intern',
    company: 'Microsoft',
    location: 'Remote',
    type: 'Internship',
    match: 58,
    missing: ['Kubernetes', 'AWS Cloud Architecture'],
    postedAgo: '2d ago',
    deadline: 'Sep 10, 2026',
    stage: 'Skill Building',
  },
  {
    id: 'j5',
    role: 'Data Analyst',
    company: 'IBM',
    location: 'Karachi, PK',
    type: 'Full-time',
    match: 71,
    missing: ['Python Data Analysis'],
    postedAgo: '3d ago',
    deadline: 'Sep 5, 2026',
    stage: 'Application & Screening',
  },
  {
    id: 'j6',
    role: 'Technology Consultant',
    company: 'Deloitte',
    location: 'Remote',
    type: 'Internship',
    match: 49,
    missing: ['Case Interviews', 'SQL'],
    postedAgo: '4d ago',
    deadline: 'Sep 22, 2026',
    stage: 'Discovery',
  },
]

// Thinking Neuron skill tree — mirrors PRD 5.1 (Subconscious Skill Mining)
export const skillGaps = [
  { name: 'AWS Cloud Architecture', value: 65 },
  { name: 'TypeScript & Modern JS', value: 82 },
  { name: 'Kubernetes Orchestration', value: 30 },
  { name: 'Python Data Analysis', value: 45 },
]

export const skillsToLearn = [
  {
    name: 'Prompt Engineering',
    note: 'Required by 4 of your top matches.',
  },
  {
    name: 'Vector Databases',
    note: 'Critical for Senior AI Engineer roles.',
  },
]

// Neural graph nodes for the "Thinking Neuron" 3D visualization
export const neuronNodes = [
  { id: 'n1', label: 'React', mastery: 0.86, group: 'frontend' },
  { id: 'n2', label: 'Node.js', mastery: 0.74, group: 'backend' },
  { id: 'n3', label: 'MongoDB', mastery: 0.62, group: 'backend' },
  { id: 'n4', label: 'Python', mastery: 0.91, group: 'ai' },
  { id: 'n5', label: 'TensorFlow', mastery: 0.4, group: 'ai' },
  { id: 'n6', label: 'System Design', mastery: 0.35, group: 'core' },
  { id: 'n7', label: 'DSA', mastery: 0.7, group: 'core' },
  { id: 'n8', label: 'AWS', mastery: 0.55, group: 'cloud' },
  { id: 'n9', label: 'Kubernetes', mastery: 0.3, group: 'cloud' },
  { id: 'n10', label: 'GraphQL', mastery: 0.48, group: 'frontend' },
  { id: 'n11', label: 'Vector DBs', mastery: 0.22, group: 'ai' },
  { id: 'n12', label: 'TypeScript', mastery: 0.82, group: 'frontend' },
]

export const neuronEdges = [
  ['n1', 'n12'], ['n1', 'n10'], ['n2', 'n3'], ['n2', 'n1'],
  ['n4', 'n5'], ['n4', 'n11'], ['n5', 'n11'], ['n6', 'n7'],
  ['n7', 'n1'], ['n7', 'n2'], ['n8', 'n9'], ['n8', 'n2'],
  ['n6', 'n8'], ['n10', 'n1'], ['n12', 'n2'],
]

export const notifications = [
  {
    id: 'ntf1',
    icon: 'target',
    title: 'New job match: Senior Frontend Engineer at Lumina',
    time: '2m ago',
    unread: true,
  },
  {
    id: 'ntf2',
    icon: 'file',
    title: 'Your AI Resume Tip for the week is ready',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'ntf3',
    icon: 'grad',
    title: 'Skill Gap analysis updated',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 'ntf4',
    icon: 'user',
    title: 'Profile view: 3 recruiters saw you',
    time: '2d ago',
    unread: false,
  },
]

export const journeyStages = [
  {
    stage: 'Discovery',
    years: 'Year 1–2',
    desc: 'Opportunity Radar, personalized timeline, role explorer.',
  },
  {
    stage: 'Skill Building',
    years: 'Year 2–3',
    desc: 'Company-specific learning paths, predictive skill-gap analysis, Thinking Neuron tree.',
  },
  {
    stage: 'Application & Screening',
    years: 'Year 3–4',
    desc: 'ATS resume builder, referral network, OA simulator, mock interviews.',
  },
  {
    stage: 'Interview & Offer',
    years: 'Year 4',
    desc: 'Company-specific prep, STAR training, coachability score, reverse pitching.',
  },
]

export const usps = [
  {
    title: 'Subconscious Skill Mining',
    desc: 'Your GitHub commits, project grades, and forum activity quietly build your skill profile — no manual data entry, ever.',
  },
  {
    title: 'Anticipatory AI — the "What-If" Simulator',
    desc: '"Learn Python now → 75% chance of a Data Analyst role in 2 years." Career predictions, not just past data.',
  },
  {
    title: 'Micro-Equity Skill Bounties',
    desc: 'Solve a peer\u2019s technical challenge, earn real micro-equity in NextGen Hub\u2019s future revenue.',
  },
]

export const competitors = [
  { name: 'Handshake', coverage: 4.5, personalization: 3, note: 'Only a job board' },
  { name: 'LinkedIn', coverage: 3, personalization: 2.5, note: 'Networking, not prep' },
  { name: 'CareerOS', coverage: 3.8, personalization: 6, note: 'Skill gaps only' },
  { name: 'AiApply', coverage: 2.2, personalization: 5.6, note: 'Auto-apply only' },
  { name: 'NextGen Hub', coverage: 9.2, personalization: 8.6, note: 'Full 4-stage journey', highlight: true },
]

export const pricingTiers = [
  {
    name: 'Explorer',
    price: 'Free',
    cadence: 'forever',
    audience: '80% of students',
    features: ['Basic skill tree', 'Limited Opportunity Radar', 'Community access'],
  },
  {
    name: 'Pro',
    price: '$19',
    cadence: '/month',
    audience: 'Serious students, actively preparing',
    featured: true,
    features: [
      'Full Opportunity Radar',
      'Company-specific learning paths',
      'Predictive skill-gap analysis',
      'OA simulator + AI mock interviews',
      'ATS resume optimizer',
      '10 Anticipatory AI predictions / month',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'annual license',
    audience: 'Universities & bootcamps',
    features: [
      'Everything in Pro',
      'Cohort analytics & placement dashboard',
      'White-labeling',
      'API access',
    ],
  },
]

export const currentUser = {
  name: 'Sarah L.',
  email: 'sarah.l@university.edu',
  year: '3rd Year, Computer Science',
  github: 'github.com/sarahl-dev',
  targetRoles: ['SDE', 'AI/ML Engineer'],
  coachability: 78,
}
