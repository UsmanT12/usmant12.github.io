export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  illustration: 'pose' | 'interview' | 'stats' | 'eeg';
  links: { label: string; href: string }[];
};

export type Experience = {
  id: string;
  role: string;
  organization: string;
  date: string;
  description: string;
  link?: { label: string; href: string };
};

export const profile = {
  name: 'Usman Tahir',
  email: 'usmantahir21.ut@gmail.com',
  github: 'https://github.com/UsmanT12',
  linkedin: 'https://www.linkedin.com/in/usmantahir2023/',
  resume: '/resume/Usman_Tahir_FA26.pdf',
};

export const projects: Project[] = [
  {
    id: 'basketball-injury-risk',
    title: 'Basketball Injury Risk Tracker',
    category: 'Computer vision · In development',
    description: 'Building a multi-player tracking pipeline at CodeBox to analyze basketball movement, assess injury risk, and support player safety.',
    technologies: ['Python', 'OpenCV', 'MediaPipe Pose', 'BoT-SORT'],
    illustration: 'pose',
    links: [{ label: 'About my role', href: '#experience-codebox' }],
  },
  {
    id: 'interview-max',
    title: 'Interview Max',
    category: 'Full-stack · Applied AI',
    description: 'An AI mock interview platform with contextual GPT-4o feedback, a real-time coding workspace, and automated tests. Built with authentication and session management.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'GPT-4o', 'WebSockets'],
    illustration: 'interview',
    links: [
      { label: 'Live site', href: 'https://ashy-ground-03df4860f.7.azurestaticapps.net/' },
      { label: 'Source code', href: 'https://github.com/saslani01/interview-maxxing' },
    ],
  },
  {
    id: 'wnba-stats',
    title: 'WNBA Stats Tracker',
    category: 'Data · Software engineering',
    description: 'Collecting official WNBA statistics with Python and BeautifulSoup, structuring them in PostgreSQL, and developing a React interface for filtering and comparing players and teams.',
    technologies: ['Python', 'PostgreSQL', 'React', 'Node.js'],
    illustration: 'stats',
    links: [
      { label: 'Live site', href: 'https://tracker-phi-murex.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/UsmanT12/tracker' },
    ],
  },
  {
    id: 'eeg-classification',
    title: 'EEG Deep Reinforcement Learning',
    category: 'Undergraduate research',
    description: 'Exploring EEG classification with scalogram representations, multimodal fusion, and a CNN-based Deep Q-Network. Automated preprocessing and benchmarked models across 37 participants.',
    technologies: ['TensorFlow', 'Keras', 'Python', 'Deep Q-Networks'],
    illustration: 'eeg',
    links: [{ label: 'Research overview', href: '#research' }],
  },
];

export const experience: Experience[] = [
  {
    id: 'codebox',
    role: 'Tech Lead',
    organization: 'CodeBox · Cal Poly',
    date: 'Oct 2026 — Present',
    description: 'Leading development of computer vision software for basketball player safety. Building a multi-player tracking pipeline with OpenCV, MediaPipe Pose, and BoT-SORT to assess injury risk.',
  },
  {
    id: 'teaching',
    role: 'Instructional Student Assistant',
    organization: 'Cal Poly · Computer Science',
    date: 'Apr 2026 — Present',
    description: 'Helping introductory Python students with problem-solving, debugging, and algorithms. Automated grading with Python and the Canvas API, reducing manual grading time by 70%, and developed tests for correctness and edge cases.',
  },
  {
    id: 'research',
    role: 'Research Assistant',
    organization: 'Cal Poly · Summer Undergraduate Research Program',
    date: 'Jun — Oct 2026',
    description: 'Developed a TensorFlow/Keras CNN-based Deep Q-Network for EEG classification, achieving 94.91% accuracy. Automated EEG preprocessing and scalogram generation, and benchmarked models across 37 participants.',
  },
  {
    id: 'codeday',
    role: 'Software Engineering Intern',
    organization: 'CodeDay / CTI',
    date: 'Jun — Aug 2024',
    description: 'Built a full-stack image classifier with Next.js, TypeScript, and FastAPI. Implemented a PCA, NumPy, and Pillow pipeline and connected the frontend and backend for model training, prediction, and accuracy reporting.',
    link: { label: 'View image classifier', href: 'https://github.com/UsmanT12/Image-Classifier' },
  },
  {
    id: 'google',
    role: 'Open Source Contributor',
    organization: 'Google / CodeDay / CTI Micro-Internship',
    date: 'Sep — Oct 2023',
    description: 'Contributed Python code to Google’s client API library, serving 170K+ users. Developed unit tests with Nox to validate API behavior and improve reliability through collaborative open-source review.',
    link: { label: 'View contribution', href: 'https://github.com/googleapis/google-api-python-client/pull/2266' },
  },
];

export const education = [
  {
    school: 'California Polytechnic State University, San Luis Obispo',
    qualification: 'B.S. in Computer Science',
    date: 'Sep 2025 — May 2027',
    details: 'Major GPA: 3.82. Studying deep learning, computer vision, networks, and operating systems, with coursework in distributed computing, systems programming, data mining, databases, and data science.',
  },
  {
    school: 'El Camino College',
    qualification: 'AS-T Mathematics · AS-T Physics',
    date: 'Aug 2022 — Jun 2025',
    details: 'Certificate of Achievement in Computer Science. Sharer Scholarship recipient ($16,000).',
  },
];

export const skills = [
  { label: 'Languages', items: 'Python, C++, C, Java, Scala, TypeScript, JavaScript, SQL, HTML, CSS' },
  { label: 'AI & ML', items: 'scikit-learn, TensorFlow, PyTorch, NumPy, Pandas, model evaluation, Deep Q-Networks, feature engineering' },
  { label: 'Web & backend', items: 'React, React Native, Expo, Next.js, Node.js, Express.js, FastAPI, REST APIs, WebSockets, OpenAI API' },
  { label: 'Data & tools', items: 'PostgreSQL, MySQL, Apache Spark, Hadoop, Supabase, Git, GitHub, Nox, Linux/Unix' },
];
