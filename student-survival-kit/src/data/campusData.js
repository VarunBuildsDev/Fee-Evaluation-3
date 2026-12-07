export const INITIAL_FOOD_ITEMS = [
  {
    id: 'food-1',
    name: 'Masala Dosa & Sambhar',
    place: 'Main Canteen',
    category: 'Canteen',
    price: 55,
    isVeg: true,
    rating: 4.6,
    votes: 48,
    tags: ['Budget Pick', 'Breakfast'],
  },
  {
    id: 'food-2',
    name: 'Rajma Chawal Bowl',
    place: 'Main Canteen',
    category: 'Canteen',
    price: 65,
    isVeg: true,
    rating: 4.5,
    votes: 62,
    tags: ['Budget Pick', 'Filling'],
  },
  {
    id: 'food-3',
    name: 'Paneer Tikka Roll',
    place: 'Nescafe Kiosk',
    category: 'Canteen',
    price: 80,
    isVeg: true,
    rating: 4.4,
    votes: 35,
    tags: ['Quick Bite'],
  },
  {
    id: 'food-4',
    name: 'Cold Coffee + Maggi Combo',
    place: 'Campus Hangout Point',
    category: 'Nearby Cafe',
    price: 75,
    isVeg: true,
    rating: 4.7,
    votes: 91,
    tags: ['Budget Pick', 'Student Favorite'],
  },
  {
    id: 'food-5',
    name: 'Egg Fried Rice & Manchurian',
    place: 'Tech Park Food Court',
    category: 'Canteen',
    price: 95,
    isVeg: false,
    rating: 4.3,
    votes: 29,
    tags: ['Lunch'],
  },
  {
    id: 'food-6',
    name: 'White Sauce Pasta & Garlic Bread',
    place: 'Byte & Brew Cafe (Gate 2)',
    category: 'Nearby Cafe',
    price: 145,
    isVeg: true,
    rating: 4.5,
    votes: 41,
    tags: ['Wi-Fi Cafe', 'Group Study'],
  },
  {
    id: 'food-7',
    name: 'Grilled Chicken Club Sandwich',
    place: 'Byte & Brew Cafe (Gate 2)',
    category: 'Nearby Cafe',
    price: 130,
    isVeg: false,
    rating: 4.4,
    votes: 22,
    tags: ['High Protein'],
  },
  {
    id: 'food-8',
    name: 'Veg Thali (4 Roti, Dal, Sabzi, Rice)',
    place: 'Hostel Annapurna Mess',
    category: 'Canteen',
    price: 70,
    isVeg: true,
    rating: 4.2,
    votes: 54,
    tags: ['Budget Pick', 'Full Meal'],
  },
];

export const TRANSPORT_DATA = {
  collegeBuses: [
    { route: 'Route B1 — City Center → Campus Gate 1', morning: '07:45 AM & 08:30 AM', evening: '04:45 PM & 05:30 PM', fare: 'Pass / ₹25' },
    { route: 'Route B2 — Metro Junction → Academic Block', morning: '08:00 AM & 08:45 AM', evening: '05:00 PM & 05:45 PM', fare: 'Pass / ₹20' },
    { route: 'Route B3 — North Township → Campus Gate 2', morning: '07:35 AM', evening: '05:15 PM', fare: 'Pass / ₹30' },
    { route: 'Route B4 — South Market → Hostel Circle', morning: '08:10 AM', evening: '05:30 PM', fare: 'Pass / ₹25' },
  ],
  shuttles: [
    { name: 'Campus Loop Shuttle A', path: 'Main Gate → Admin → Block A → Library → Hostels', frequency: 'Every 15 mins (8 AM – 7 PM)' },
    { name: 'Hostel Express E-Cart', path: 'Boys & Girls Hostels ↔ Academic Block B', frequency: 'Every 10 mins (8 AM – 9 PM)' },
  ],
  hubs: [
    { name: 'Central Railway Station', distance: '6.5 km', travelTime: '18–25 mins', bestMode: 'Metro / Auto (₹95–₹130)' },
    { name: 'Inter-State Bus Stand (ISBT)', distance: '4.8 km', travelTime: '14–20 mins', bestMode: 'College Bus B1 / Auto (₹75–₹100)' },
    { name: 'City Metro Station (Nearest)', distance: '2.2 km', travelTime: '7–10 mins', bestMode: 'Shared E-Rickshaw (₹20)' },
  ],
  presetDestinations: [
    { label: 'Nearest Metro Station (2.2 km)', distance: 2.2 },
    { label: 'Inter-State Bus Stand (4.8 km)', distance: 4.8 },
    { label: 'Central Railway Station (6.5 km)', distance: 6.5 },
    { label: 'City Tech Mall (8.0 km)', distance: 8.0 },
  ],
};

export const EVENTS_AND_CLUBS = [
  {
    id: 'evt-hackathon-2026',
    title: 'CodeStorm 24-Hour AI & Web Hackathon',
    category: 'Hackathon',
    organizer: 'ACM Student Chapter & AI/ML Club',
    date: '2026-12-18',
    time: '09:00 AM onwards',
    venue: 'Innovation Auditorium, Block B',
    teamSize: '2–4 Members',
    fee: 'Free for Students',
    description:
      'Build real-world solutions in Web Development, Generative AI, or Campus Sustainability within 24 hours. Mentorship from senior developers, certificates, and ₹50,000 prize pool.',
    highlights: ['Free Snacks & Midnight Coffee', 'Industry Jury Panel', 'Internship Interview Fast-Track'],
  },
  {
    id: 'evt-react-workshop',
    title: 'Hands-on React & REST API Bootcamp',
    category: 'Workshop',
    organizer: 'WebDev Guild',
    date: '2026-12-12',
    time: '02:00 PM – 05:00 PM',
    venue: 'CSE Seminar Hall 204',
    teamSize: 'Individual',
    fee: 'Free',
    description:
      'Interactive 3-hour session covering React Hooks, Context API, Fetch API error handling, and deploying your first portfolio project on Vercel.',
    highlights: ['Bring Your Laptop', 'Starter Repo Included', 'Participation Certificate'],
  },
  {
    id: 'evt-tech-fest',
    title: 'TechnoVision Annual Tech Symposium',
    category: 'Event',
    organizer: 'Student Council',
    date: '2026-12-22',
    time: '10:00 AM – 06:00 PM',
    venue: 'Main Open-Air Amphitheatre',
    teamSize: 'Open to All',
    fee: 'Free with College ID',
    description:
      'Flagship technical festival featuring Robo-Soccer, UI/UX Design Sprint, Blind Coding, and Alumni Tech Talks.',
    highlights: ['12+ Competitions', 'Live Project Expo', 'Food Stalls'],
  },
  {
    id: 'club-ai-ml',
    title: 'NeuralNet — AI & Machine Learning Club',
    category: 'Club',
    organizer: 'CSE (AI/ML) Department',
    date: 'Weekly Fridays',
    time: '04:30 PM – 06:00 PM',
    venue: 'AI Lab 302, Block A',
    teamSize: 'Open Membership',
    fee: 'Free',
    description:
      'Student-led community exploring Kaggle competitions, Python ML pipelines, paper reading circles, and collaborative semester projects.',
    highlights: ['Weekly Peer Sessions', 'Kaggle Study Jams', 'Project Showcases'],
  },
  {
    id: 'club-gdsc',
    title: 'Campus Developer & Open Source Club',
    category: 'Club',
    organizer: 'CSE Coding Society',
    date: 'Every Wednesday',
    time: '04:00 PM – 05:30 PM',
    venue: 'Innovation Hub',
    teamSize: 'Open Membership',
    fee: 'Free',
    description:
      'Learn Git/GitHub, Web Development, Cloud Basics, and contribute to open-source campus tools like Student Survival Kit.',
    highlights: ['Peer Code Reviews', 'DSA Mock Interviews', 'Hackathon Squads'],
  },
  {
    id: 'evt-ml-workshop',
    title: 'Data Visualization & Portfolio Prep Workshop',
    category: 'Workshop',
    organizer: 'Training & Placement Cell',
    date: '2026-12-20',
    time: '11:00 AM – 01:30 PM',
    venue: 'Placement Seminar Hall',
    teamSize: 'Individual',
    fee: 'Free',
    description:
      'Learn how to present 3rd-semester college projects cleanly on GitHub and resume for summer internship shortlisting.',
    highlights: ['ATS Resume Review', 'GitHub README Tips', 'Mock Q&A'],
  },
];

export const DEFAULT_EMERGENCY_CONTACTS = [
  { id: 'em-1', title: 'National Ambulance Service', number: '108', category: 'Medical', note: '24x7 Emergency Ambulance (Demo / Standard Helpline)', available: '24/7' },
  { id: 'em-2', title: 'College Medical Room', number: '+91 98110-00101', category: 'Medical', note: 'Ground Floor, Admin Wing (Sample Campus Contact)', available: '8:00 AM – 8:00 PM' },
  { id: 'em-3', title: 'Campus Security Control Room', number: '+91 98110-00202', category: 'Security', note: 'Main Gate 1 Desk (Sample Campus Contact)', available: '24/7' },
  { id: 'em-4', title: 'Women’s Helpline (National)', number: '1091', category: 'Helpline', note: '24x7 Women Safety Helpline (Standard Helpline)', available: '24/7' },
  { id: 'em-5', title: 'Anti-Ragging & Student Safety Cell', number: '1800-180-5522', category: 'Helpline', note: 'UGC National Anti-Ragging Helpline (Demo Ref)', available: '24/7' },
  { id: 'em-6', title: 'City Care Multispecialty Hospital', number: '+91 98110-00303', category: 'Hospital', note: '1.8 km from Campus Gate 2 (Sample Hospital)', available: '24/7 Trauma Care' },
];

export const CAMPUS_ZONES = [
  {
    id: 'zone-block-a',
    name: 'Academic Block A (CSE & AI/ML)',
    shortCode: 'BLK-A',
    category: 'Academics',
    timings: '8:30 AM – 6:00 PM',
    floorInfo: '4 Floors • Labs 101–408',
    facilities: ['AI/ML Computer Labs', 'Web Dev Lab', 'CSE Faculty Cabins', 'Wi-Fi Zone'],
    directions: 'Enter Main Gate → Walk 120m straight past the Central Lawn → Turn left at the Clock Tower.',
  },
  {
    id: 'zone-block-b',
    name: 'Academic Block B (Auditorium & ECE)',
    shortCode: 'BLK-B',
    category: 'Academics',
    timings: '8:30 AM – 6:30 PM',
    floorInfo: '3 Floors • Innovation Auditorium',
    facilities: ['Seminar Halls', 'Hackathon Hall', 'Electronics Labs', 'Placement Cell'],
    directions: 'Walk 80m east from Academic Block A along the covered corridor.',
  },
  {
    id: 'zone-library',
    name: 'Central Knowledge Library',
    shortCode: 'LIB',
    category: 'Library',
    timings: '8:00 AM – 10:00 PM (11 PM during Exams)',
    floorInfo: '3 Floors • Silent Reading Zone on 2nd Floor',
    facilities: ['45,000+ Books', 'Digital Journals', 'Quiet Study Pods', 'Printing & Scan Desk'],
    directions: 'Located directly behind the Main Fountain, between Block A and the Cafeteria.',
  },
  {
    id: 'zone-cafeteria',
    name: 'Student Cafeteria & Food Court',
    shortCode: 'CAFE',
    category: 'Food',
    timings: '8:00 AM – 9:00 PM',
    floorInfo: 'Ground & Open Terrace Seating',
    facilities: ['Main Canteen', 'Nescafe Kiosk', 'Stationery Counter', 'UPI Accepted'],
    directions: '50m south of Central Library towards the Hostel Road.',
  },
  {
    id: 'zone-hostels',
    name: 'Boys & Girls Hostel Complex',
    shortCode: 'HSTL',
    category: 'Hostels',
    timings: '24/7 Resident Access (Curfew 10:30 PM)',
    floorInfo: 'Blocks H1–H4 + Annapurna Mess',
    facilities: ['Common Study Rooms', 'Laundry Service', '24x7 Power Backup', 'Night Canteen'],
    directions: 'Take the Shuttle E-Cart from Main Gate or walk 350m down the Pine Avenue.',
  },
  {
    id: 'zone-parking',
    name: 'Two-Wheeler & Cycle Parking',
    shortCode: 'PARK',
    category: 'Parking',
    timings: '7:00 AM – 9:30 PM',
    floorInfo: 'Gate 1 & Gate 2 Covered Bays',
    facilities: ['EV Charging Point', 'Helmet Locker', 'CCTV Monitored', 'Student Sticker Required'],
    directions: 'Immediately inside Gate 1 on the right-hand side before the Security Booth.',
  },
  {
    id: 'zone-medical',
    name: 'Medical Room & Wellness Center',
    shortCode: 'MED',
    category: 'Support',
    timings: '8:00 AM – 8:00 PM',
    floorInfo: 'Ground Floor, Admin Wing',
    facilities: ['Duty Doctor', 'First-Aid & Beds', 'Counselor Desk', 'Emergency Ambulance Bay'],
    directions: 'Ground floor right wing of the Admin Building near Main Gate 1.',
  },
  {
    id: 'zone-sports',
    name: 'Sports Ground & Gymkhana',
    shortCode: 'SPRT',
    category: 'Recreation',
    timings: '6:00 AM – 8:30 PM',
    floorInfo: 'Outdoor Ground + Indoor Court',
    facilities: ['Basketball & Badminton', 'Student Gym', 'Cricket Nets', 'Table Tennis'],
    directions: 'Adjacent to the Hostel Complex via Gate 2.',
  },
];

export const DEFAULT_PACKING_ITEMS = [
  { id: 'pk-1', name: 'Casual T-shirts & Jeans (5 sets)', category: 'Clothes', packed: true },
  { id: 'pk-2', name: 'Formal Shirt & Trousers (Viva / Lab)', category: 'Clothes', packed: false },
  { id: 'pk-3', name: 'Hoodie / Light Jacket', category: 'Clothes', packed: false },
  { id: 'pk-4', name: 'Phone Charger & Type-C Cable', category: 'Charger', packed: true },
  { id: 'pk-5', name: 'Power Bank (10,000mAh+)', category: 'Charger', packed: false },
  { id: 'pk-6', name: 'College ID Card & Library Card', category: 'Documents', packed: true },
  { id: 'pk-7', name: 'Aadhaar Card & Passport Photos', category: 'Documents', packed: false },
  { id: 'pk-8', name: 'Laptop + Laptop Charger + Mouse', category: 'Laptop', packed: true },
  { id: 'pk-9', name: 'USB Pendrive & Earphones', category: 'Laptop', packed: false },
  { id: 'pk-10', name: 'Paracetamol, Band-Aids & Antacid', category: 'Medicines', packed: false },
  { id: 'pk-11', name: 'Prescription Medicines (if any)', category: 'Medicines', packed: false },
  { id: 'pk-12', name: 'Toothbrush, Toiletries & Towel', category: 'Personal Essentials', packed: true },
  { id: 'pk-13', name: 'Reusable Water Bottle & Umbrella', category: 'Personal Essentials', packed: false },
];

export const CAREER_RESOURCES = {
  resumeTemplates: [
    {
      id: 'res-1',
      title: 'B.Tech CSE (AI/ML) Internship Resume — Single Page',
      focus: 'ATS-Friendly • Clean Sections',
      highlights: ['Education + CGPA', 'Technical Skills (HTML/CSS/JS/React/Python)', '2–3 Academic Projects with Metrics'],
      templateText: `YOUR FULL NAME
Email: you@college.edu | LinkedIn: linkedin.com/in/yourname | GitHub: github.com/yourname

EDUCATION
B.Tech in Computer Science & Engineering (AI & ML) — Semester 3
Current CGPA: 8.6 / 10.0

TECHNICAL SKILLS
Frontend: HTML5, CSS3, JavaScript (ES6+), React, React Router
Tools: Vite, Git, GitHub, VS Code, Jest, React Testing Library
Programming: Python, C, Basic SQL

PROJECTS
Student Survival Kit — All-in-One College Platform (React, Vite, CSS3)
- Built 18+ interactive modules including Attendance Calculator, CGPA Tracker, Study Hub & Weather API integration.
- Implemented React Router protected/nested routes, Context API state, and Jest unit tests.

ACHIEVEMENTS & CERTIFICATIONS
- Responsive Web Design Certification — freeCodeCamp
- Participant, CodeStorm Campus Hackathon`,
    },
    {
      id: 'res-2',
      title: 'Frontend / React Developer Fresher Template',
      focus: 'Project-First Layout',
      highlights: ['Live Demo & GitHub Links', 'UI/UX & API Integration Bullet Points', 'Clean Chronological Order'],
      templateText: `YOUR FULL NAME — FRONTEND DEVELOPER
Portfolio: yoursite.vercel.app | GitHub: github.com/yourname

SUMMARY
3rd-semester B.Tech CSE student passionate about building responsive, accessible React applications.

CORE STACK
HTML5 • CSS3 (Flexbox & Grid) • JavaScript (ES6+) • React 18 • Fetch API • Jest

FEATURED PROJECTS
1. Student Survival Kit — Full modular React SPA with localStorage persistence and dark mode.
2. Weather & Book Finder — Async Fetch API integration with debounced search and pagination.`,
    },
  ],
  internshipSites: [
    { name: 'Internshala', url: 'https://internshala.com/', bestFor: '1st & 2nd Year Paid Internships in India' },
    { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/', bestFor: 'Tech Startups, MNC Internships & Referrals' },
    { name: 'Wellfound (AngelList)', url: 'https://wellfound.com/', bestFor: 'Early-Stage Software Startups' },
    { name: 'Unstop', url: 'https://unstop.com/', bestFor: 'Hackathons, Case Competitions & Hiring Challenges' },
    { name: 'GitHub Student Developer Pack', url: 'https://education.github.com/pack', bestFor: 'Free Developer Tools & Cloud Credits' },
  ],
  linkedinTips: [
    'Use a clear headline: "B.Tech CSE (AI/ML) Student | React & JavaScript Developer | Building Projects".',
    'Pin your best 2 GitHub projects with screenshots and live Vercel/Netlify links in your Featured section.',
    'Write short posts explaining what you learned after completing a project or hackathon.',
    'Connect with college seniors and alumni politely with a 1-line personalized note.',
  ],
  interviewTopics: [
    { topic: 'HTML & CSS', questions: 'Semantic HTML, Box Model, Flexbox vs Grid, Media Queries, Accessibility.' },
    { topic: 'JavaScript ES6+', questions: 'let vs const, Closures, Promises vs async/await, map/filter/reduce, Event Loop.' },
    { topic: 'React Fundamentals', questions: 'Virtual DOM, Props vs State, useState/useEffect/useMemo/useCallback, Context API, React Router.' },
    { topic: 'DSA Basics', questions: 'Arrays, Strings, HashMaps, Two Pointers, Stacks/Queues, Time & Space Complexity.' },
  ],
};

export const INITIAL_LOST_FOUND = [
  {
    id: 'lf-1',
    type: 'Lost',
    item: 'Blue Casio Scientific Calculator (fx-991ES)',
    location: 'Academic Block A — Room 204',
    date: '2026-12-06',
    description: 'Left on the back desk after Maths III lecture. Has a small white sticker on the back cover.',
    contact: 'Aarav • +91 98765-43210',
    status: 'Open',
  },
  {
    id: 'lf-2',
    type: 'Found',
    item: 'Black Boat Airdopes Case',
    location: 'Central Library 2nd Floor',
    date: '2026-12-05',
    description: 'Found near the silent reading pod #12. Deposited at the Library Issue Desk.',
    contact: 'Library Helpdesk • Ext 114',
    status: 'Open',
  },
  {
    id: 'lf-3',
    type: 'Lost',
    item: 'College ID Card — Sneha Verma (3rd Sem CSE)',
    location: 'Main Canteen Area',
    date: '2026-12-04',
    description: 'Navy lanyard with ID card and library barcode.',
    contact: 'sneha.v@college.edu',
    status: 'Resolved',
  },
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    category: 'Cafeteria',
    target: 'Main Canteen',
    rating: 4,
    author: 'Rohan Mehta (Sem 3)',
    comment: 'Masala Dosa and Rajma Chawal are super affordable and fresh during lunch hours. Seating gets crowded around 1 PM.',
    createdAt: '2026-12-03',
  },
  {
    id: 'rev-2',
    category: 'Campus Facilities',
    target: 'Central Knowledge Library',
    rating: 5,
    author: 'Ananya Gupta (Sem 5)',
    comment: 'Silent reading zone on the 2nd floor has great Wi-Fi and power sockets at every desk. Best place before exams!',
    createdAt: '2026-12-01',
  },
  {
    id: 'rev-3',
    category: 'Clubs',
    target: 'NeuralNet AI/ML Club',
    rating: 5,
    author: 'Kabir Singh (Sem 3)',
    comment: 'Friendly seniors and practical hands-on sessions every Friday. Learned Python data visualization in two weeks.',
    createdAt: '2026-11-28',
  },
  {
    id: 'rev-4',
    category: 'Student Services',
    target: 'Campus Shuttle Service',
    rating: 4,
    author: 'Priya Nair (Sem 4)',
    comment: 'Very reliable between Main Gate and Hostels, especially in the mornings.',
    createdAt: '2026-11-25',
  },
];

export const AI_QA_KNOWLEDGE = [
  {
    keywords: ['library', 'book', 'read', 'study room'],
    answer:
      'The Central Knowledge Library is located directly behind the Main Fountain between Block A and the Cafeteria. It is open 8:00 AM – 10:00 PM (extended to 11:00 PM during exams) with silent study pods on the 2nd floor.',
    link: { label: 'Open Campus Map', to: '/app/campus-map' },
  },
  {
    keywords: ['cgpa', 'sgpa', 'grade', 'gpa', 'credit'],
    answer:
      'SGPA = Σ(Subject Credits × Grade Points) / Total Semester Credits. CGPA = Σ(Semester SGPA × Semester Credits) / Total Credits across all semesters. You can calculate both instantly in the CGPA Calculator!',
    link: { label: 'Open CGPA Calculator', to: '/app/cgpa' },
  },
  {
    keywords: ['attendance', '75', 'bunk', 'miss', 'classes'],
    answer:
      'To maintain 75% attendance, your attended/total ratio must be at least 0.75. If you fall below 75%, you need consecutive classes = 3 × Total − 4 × Attended. Check exact numbers using the Attendance Calculator.',
    link: { label: 'Open Attendance Calculator', to: '/app/attendance' },
  },
  {
    keywords: ['exam', 'prepare', 'study', 'pomodoro', 'notes', 'pyq'],
    answer:
      'Start with Previous Year Questions (PYQs) to spot high-weightage topics, revise semester notes in 25-minute Pomodoro sprints, and track your deadlines in the To-Do List.',
    link: { label: 'Open Study Hub', to: '/app/study-hub' },
  },
  {
    keywords: ['material', 'syllabus', 'youtube', 'course', 'certificate', 'notes'],
    answer:
      'All semester-wise notes, PYQs, free YouTube playlists, and free certification links (freeCodeCamp, NPTEL, Google) are organized inside the Study Hub. You can also save your own lecture notes in My Notes!',
    link: { label: 'Browse Study Hub', to: '/app/study-hub' },
  },
  {
    keywords: ['event', 'club', 'hackathon', 'workshop', 'fest'],
    answer:
      'Upcoming college events, hackathons, workshops, and technical clubs are listed on the Events & Clubs page, where you can view details and register directly.',
    link: { label: 'View Events & Clubs', to: '/app/events' },
  },
  {
    keywords: ['budget', 'money', 'expense', 'rent', 'saving'],
    answer:
      'Track your monthly allowance, hostel rent, food, travel, and miscellaneous spending inside the Budget Calculator to keep at least 20–25% savings.',
    link: { label: 'Open Budget Calculator', to: '/app/budget' },
  },
  {
    keywords: ['food', 'canteen', 'cafe', 'eat', 'mess'],
    answer:
      'Check the Campus Food Guide for affordable canteen items under ₹80, student ratings, and nearby cafes with Wi-Fi.',
    link: { label: 'Open Campus Food Guide', to: '/app/food-guide' },
  },
  {
    keywords: ['bus', 'shuttle', 'cab', 'auto', 'railway', 'transport'],
    answer:
      'You can view college bus schedules, 15-minute campus shuttles, nearest station distances, and estimate auto/cab fares in the Transport section.',
    link: { label: 'Open Transport Guide', to: '/app/transport' },
  },
  {
    keywords: ['emergency', 'ambulance', 'medical', 'doctor', 'security', 'helpline'],
    answer:
      'For urgent help: Ambulance is 108, Women’s Helpline is 1091, and sample Campus Security & Medical Room contacts are listed on the Emergency page.',
    link: { label: 'Open Emergency Contacts', to: '/app/emergency' },
  },
];

export const FUN_QUOTES = [
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
  { text: 'Success is the sum of small efforts, repeated day in and day out.', author: 'Robert Collier' },
  { text: 'Code is like humor. When you have to explain it, it’s bad.', author: 'Cory House' },
  { text: 'The best way to predict the future is to build it.', author: 'Alan Kay' },
  { text: 'Consistency beats intensity when preparing for semester exams.', author: 'Senior Student Wisdom' },
];

export const FUN_MEMES = [
  {
    id: 'm1',
    title: 'Me checking Attendance Calculator at 74.9%',
    punchline: '"Just 1 more morning 8 AM lecture and I am officially an academic weapon."',
    likes: 42,
  },
  {
    id: 'm2',
    title: 'CSS Centering before Flexbox & Grid vs After',
    punchline: 'Before: 14 lines of margin hacks. After: display: flex; justify-content: center; align-items: center;',
    likes: 67,
  },
  {
    id: 'm3',
    title: 'Teacher: "Did you use localStorage or a backend?"',
    punchline: 'Me: "JSON.stringify() and JSON.parse() carried my entire 3rd semester demo!"',
    likes: 58,
  },
];

export const CAMPUS_FACTS = [
  'The 2nd floor of the Central Library has the fastest campus Wi-Fi and 60+ power outlets.',
  'Canteen Cold Coffee + Maggi sales spike by 300% during mid-semester exam weeks.',
  'Attending just 3 consecutive extra classes can jump a 72% attendance record back above 75%.',
  'Most campus hackathon winners start with a simple working MVP rather than complex slides.',
];

export const WEB_DEV_QUIZ = [
  {
    question: 'Which React Hook is best for running side effects like Fetch API calls?',
    options: ['useState', 'useEffect', 'useMemo', 'useRef'],
    answerIndex: 1,
  },
  {
    question: 'Which method converts a JavaScript object into a JSON string for localStorage?',
    options: ['JSON.parse()', 'JSON.stringify()', 'Object.keys()', 'localStorage.encode()'],
    answerIndex: 1,
  },
  {
    question: 'Which CSS layout system is designed for two-dimensional rows AND columns?',
    options: ['CSS Grid', 'Float', 'Inline-block', 'Position fixed'],
    answerIndex: 0,
  },
  {
    question: 'In React Router v6, which component renders matched child routes inside a layout?',
    options: ['<Switch>', '<Outlet />', '<Redirect>', '<Fragment>'],
    answerIndex: 1,
  },
  {
    question: 'What does debouncing a search input achieve?',
    options: [
      'Deletes browser cookies',
      'Delays execution until the user stops typing for a set time',
      'Converts JSX into HTML',
      'Encrypts passwords in localStorage',
    ],
    answerIndex: 1,
  },
];
