const API_BASE = '/api';

export const DEFAULT_PORTFOLIO = {
  name: 'Dev Chandiramani',
  title: 'Full-Stack Developer & QA Engineer',
  tagline: 'Building modern web apps with React, Laravel & MongoDB',
  location: 'Mumbai, India',
  email: 'devchandiramani.dc@gmail.com',
  phone: '9028338338',
  github_username: 'devchandiramanidc',
  website: 'https://github.com/devchandiramanidc',
  bio: 'BE Information Technology student at Vivekanand Education Society Institute Of Technology (VESIT), Mumbai (CGPA 8.69/10.0) with hands-on experience in Full-Stack Web Development (React, Laravel, Java, MySQL, MongoDB) and QA Automation Testing (Selenium, Cypress, TestNG).',
  wallpaper: 'win10-hero',
  accent_color: '#0078D7',
  dark_mode: true,
  skills: [
    { name: 'React & JavaScript', level: 92, category: 'Libraries & Languages' },
    { name: 'Laravel & PHP', level: 88, category: 'Frameworks' },
    { name: 'Java & JDBC', level: 85, category: 'Languages' },
    { name: 'Tailwind CSS & Bootstrap', level: 90, category: 'Frameworks' },
    { name: 'MySQL & MongoDB', level: 86, category: 'Databases' },
    { name: 'Selenium, Cypress & TestNG', level: 88, category: 'QA & Testing' },
  ],
  experience: [
    {
      role: 'QA Engineer Intern',
      company: 'The Lonely Bag',
      period: 'September 2025 - November 2025',
      summary: 'Performed manual and automated testing, identified defects, and ensured application quality through structured test cases.',
    },
    {
      role: 'Web Developer Intern',
      company: 'Insys Technologies',
      period: 'June 2023 - July 2023',
      summary: 'Developed and maintained responsive web applications while optimizing performance and user experience using modern web technologies.',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Engineering in Information Technology',
      institution: 'Vivekanand Education Society Institute Of Technology, Mumbai',
      period: 'Expected Graduation: June 2027',
      score: 'Current CGPA: 8.69 / 10.0 | Average CGPA: 8.85 / 10.0',
    },
    {
      degree: 'Diploma in Computer Engineering',
      institution: 'Vivekanand Education Society Polytechnic',
      period: 'June 2022',
      score: 'Percentage: 82.17%',
    },
  ],
  resume_projects: [
    {
      name: 'CodeQuery',
      stack: 'PHP, Laravel, Bootstrap, JavaScript',
      points: [
        'Built a Stack Overflow-like Q&A platform with posting, answering, and notifications',
        'Implemented voting system (upvotes/downvotes, accepted answers)',
        'Integrated authentication using Laravel Breeze and responsive UI',
      ],
    },
    {
      name: 'MyWeather Web App',
      stack: 'React, Vite, OpenWeather API',
      points: [
        'Developed a real-time weather app with city-based search functionality',
        'Displayed key data like temperature, humidity, and wind speed using API',
        'Used React Hooks (useState, useEffect) and MUI for UI',
      ],
    },
    {
      name: 'Automation Testing',
      stack: 'Selenium, Cypress, TestNG, JUnit',
      points: [
        'Automated end-to-end test cases for web applications using Selenium & Cypress',
        'Performed functional, regression, and cross-browser testing',
        'Implemented data-driven testing frameworks using TestNG/JUnit',
      ],
    },
    {
      name: 'EduTrack',
      stack: 'Java, JDBC, MySQL',
      points: [
        'Built a CRUD-based student management system using JDBC',
        'Implemented features like registration, course allocation, and marks tracking',
        'Applied OOP principles for modular design',
      ],
    },
  ],
};

export async function fetchPortfolio() {
  try {
    const res = await fetch(`${API_BASE}/portfolio`);
    if (!res.ok) throw new Error('Failed to fetch portfolio');
    return await res.json();
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export async function updatePortfolio(payload) {
  const res = await fetch(`${API_BASE}/portfolio`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to update portfolio');
  return await res.json();
}

export async function fetchGithubData(username, refresh = false) {
  const query = new URLSearchParams();
  if (username) query.set('username', username);
  if (refresh) query.set('refresh', '1');
  const res = await fetch(`${API_BASE}/github/repos?${query.toString()}`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to fetch GitHub repositories');
  }
  return await res.json();
}

export async function sendContactMessage(payload) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to send message');
  }
  return await res.json();
}

export async function fetchMessages() {
  try {
    const res = await fetch(`${API_BASE}/messages`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}
