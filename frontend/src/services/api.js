const API_BASE = import.meta.env.VITE_API_BASE || '/api';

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

const STORAGE_KEY = 'portfolio_os_data_v1';
const MSG_STORAGE_KEY = 'portfolio_os_messages_v1';

export async function fetchPortfolio() {
  try {
    const res = await fetch(`${API_BASE}/portfolio`);
    if (!res.ok) throw new Error('Failed to fetch portfolio');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    return await res.json();
  } catch {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_PORTFOLIO, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PORTFOLIO;
  }
}

export async function updatePortfolio(payload) {
  let merged = { ...DEFAULT_PORTFOLIO, ...payload };
  try {
    const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    merged = { ...DEFAULT_PORTFOLIO, ...current, ...payload };
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...payload }));
  } catch {
    // ignore storage errors
  }
  return { portfolio: merged };
}

export async function fetchGithubData(username, refresh = false) {
  const targetUser = (username || DEFAULT_PORTFOLIO.github_username || 'devchandiramanidc').trim();
  try {
    const query = new URLSearchParams();
    if (targetUser) query.set('username', targetUser);
    if (refresh) query.set('refresh', '1');
    const res = await fetch(`${API_BASE}/github/repos?${query.toString()}`, {
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Backend unavailable');
    }
    return await res.json();
  } catch {
    // Direct GitHub REST API fallback (enables static hosting on GitHub Pages)
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(targetUser)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(targetUser)}/repos?sort=updated&per_page=30&type=owner`),
    ]);
    if (!userRes.ok) {
      throw new Error('Failed to fetch GitHub profile');
    }
    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    return {
      source: 'github-api-direct',
      user,
      repos: Array.isArray(repos) ? repos : [],
    };
  }
}

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'd1536f81-347b-4671-9ad6-19a96872a39a';

export async function sendContactMessage(payload) {
  let wfResult = null;
  // Forward email directly from browser via Web3Forms (avoids Worker IP 429 rate-limits)
  if (WEB3FORMS_KEY) {
    try {
      const wfRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Portfolio OS',
          name: payload.name,
          email: payload.email,
          subject: `[Portfolio OS] ${payload.subject}`,
          message: payload.message,
        }),
      });
      wfResult = await wfRes.json().catch(() => null);
      if (!wfRes.ok || (wfResult && wfResult.success === false)) {
        console.warn('Web3Forms error:', wfRes.status, wfResult);
      }
    } catch (err) {
      console.warn('Web3Forms network error:', err);
    }
  }

  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Backend unavailable');
    }
    return await res.json();
  } catch {
    const entry = { ...payload, created_at: new Date().toISOString() };
    try {
      const existing = JSON.parse(localStorage.getItem(MSG_STORAGE_KEY) || '[]');
      localStorage.setItem(MSG_STORAGE_KEY, JSON.stringify([entry, ...existing]));
    } catch {
      // ignore storage errors
    }
    return { status: 'ok', data: entry };
  }
}

export async function fetchMessages() {
  try {
    const res = await fetch(`${API_BASE}/messages`, {
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) throw new Error('No backend');
    return await res.json();
  } catch {
    try {
      return JSON.parse(localStorage.getItem(MSG_STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }
}
