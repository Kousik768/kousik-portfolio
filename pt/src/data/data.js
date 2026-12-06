// All content comes from the resume. Placeholders are wrapped in [BRACKETS].
export const profile = {
  name: 'Kousik Singarapu',
  title: 'Full Stack Developer | Automation & AI Enthusiast',
  tagline: 'B.Tech graduate building practical solutions through full-stack development, automation, and AI-powered applications.',
  location: 'Narsapur, Andhra Pradesh, India',
  email: 'kousiksingarapu8@gmail.com',
  phone: '+91 7382209482',
  github: '[ADD GITHUB URL]',
  linkedin: '[ADD LINKEDIN URL]',
  resume: '/resume.pdf',
}
export const isLink = (u) => /^https?:\/\//.test(u)

export const about = [
  'I hold a B.Tech in Electronics and Communication Engineering and have moved towards software and full-stack development, with a growing interest in automation and AI.',
  'I learn by building: my projects include n8n-based AI chatbots, Flask web applications and a Verilog adder design from my engineering studies.',
  'I worked for a year as a Process Associate at Selectsys India Pvt Ltd, and completed a Full Stack Web Developer internship at EduSkills. I am continuing to grow my technical skills.',
]

export const skills = [
  { group: 'Languages & Web', items: ['Python', 'C++', 'HTML', 'CSS', 'JavaScript', 'Flask', 'SQLite'] },
  { group: 'Automation & AI', items: ['n8n', 'AI API Integrations'] },
  { group: 'Tools', items: ['Git', 'MS Excel', 'MS Word'] },
  { group: 'Soft Skills', items: ['Communication', 'Adaptability', 'Problem Solving'] },
]

export const work = {
  role: 'Process Associate, USA Process', company: 'Selectsys India Pvt Ltd', period: '2025 – 2026 (1 year)',
  points: [
    'Managed end-to-end process operations for US-based clients using MS Excel, MS Outlook, and Google Sheets/Docs.',
    'Ensured accurate data tracking, timely turnaround, and adherence to SLA and quality standards.',
    'Prepared reports and presentations using MS Excel, MS PowerPoint, and MS Word.',
    'Coordinated with cross-functional and international teams through MS Outlook.',
    'Worked on resolving escalations and supporting continuous process improvement.',
  ],
  tools: ['MS Excel', 'MS Word', 'MS PowerPoint', 'MS Outlook', 'Google Sheets', 'Google Docs'],
  strengths: ['Professional communication', 'Process management', 'Accuracy', 'Client coordination', 'Documentation', 'Team collaboration', 'Problem solving', 'Working with international clients'],
}

export const internship = {
  role: 'Full Stack Web Developer Intern', company: 'EduSkills',
  points: [
    'Built responsive web applications.',
    'Managed databases.',
    'Implemented RESTful APIs on real-world projects under industry guidance.',
    'Gained hands-on experience in project architecture.',
    'Gained experience with debugging best practices.',
  ],
}

const G = '[ADD GITHUB URL]', D = '[ADD PROJECT DEMO]'
export const projectGroups = [
  { group: 'AI & Automation', projects: [
    { name: 'AI Chatbot using n8n', summary: 'An automated AI-powered chatbot workflow that processes user queries and generates real-time responses without manual intervention.',
      tech: ['n8n', 'AI APIs'], features: ['Automated query handling', 'AI API integration', 'Real-time responses'], contribution: 'Built the n8n workflow and integrated AI APIs.', github: G, demo: D },
    { name: 'Telegram AI Chatbot using n8n', summary: "A Telegram-integrated AI chatbot that connects Telegram's Bot API with AI APIs to automate message handling.",
      tech: ['n8n', 'Telegram Bot API', 'AI APIs'], features: ['Automated message handling', 'Real-time conversational responses'], contribution: 'Developed the Telegram integration with n8n and AI APIs.', github: G, demo: D },
  ]},
  { group: 'Web Applications', projects: [
    { name: 'Union Bank Secure Banking System', summary: 'A secure banking web application with user authentication and session management.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'SQLite'], features: ['User authentication', 'Session management', 'Safe transaction handling'], contribution: 'Built the web application with a Flask and SQLite backend.', github: G, demo: D },
    { name: 'AI Google Translator Pro', summary: 'An AI-powered translation web application for real-time multi-language translation.',
      tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'AI APIs'], features: ['Backend API calls for translation', 'Real-time multi-language translation'], contribution: 'Built the web application and its backend API calls.', github: G, demo: D },
    { name: 'Todo Application', summary: 'A responsive to-do list application built with vanilla JavaScript.',
      tech: ['Vanilla JavaScript', 'DOM manipulation'], features: ['Task creation', 'Task completion toggle', 'Task deletion', 'Dynamic DOM updates'], contribution: 'Built the application.', github: G, demo: D },
  ]},
  { group: 'Academic / VLSI', projects: [
    { name: 'Sparse-4 Kogge-Stone Adder (SKSA-4)', summary: 'A high-speed, power-efficient adder design that computes carries at every 4th bit and uses clock gating. Reported power fell from 257 mW to 161 mW.',
      tech: ['Verilog', 'Xilinx Vivado'], features: ['Carries computed at every 4th bit', 'Clock gating', 'Power reduced from 257 mW to 161 mW'], contribution: 'Designed the adder as an academic project.', github: G, demo: null },
  ]},
]

export const education = [
  { degree: 'Bachelor of Technology, Electronics and Communication Engineering', school: 'Swarnandhra College of Engineering and Technology', period: '2021 – 2025', score: 'CGPA: 7.23' },
  { degree: 'Intermediate', school: 'Sri Gowtami Junior College, Narsapur', period: '2019 – 2021', score: 'Percentage: 66%' },
  { degree: 'Secondary School', school: 'S.N.S MPL High School', period: '2018 – 2019', score: 'CGPA: 8.0' },
]

export const certifications = [
  { name: 'Internship in Artificial Intelligence - Machine Learning', issuer: 'Great Learning' },
  { name: 'Python Fundamentals', issuer: 'Great Learning' },
  { name: 'Internship in Power BI', issuer: 'TRIARIGHT SOLUTIONS' },
  { name: 'Participant, AINCAT 2025', issuer: 'Naukri Campus' },
]
