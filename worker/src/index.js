const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...CORS_HEADERS,
    },
  });
}

function defaultPortfolio(username = 'devchandiramanidc') {
  return {
    slug: 'default',
    name: 'Dev Chandiramani',
    title: 'Full-Stack Developer & QA Engineer',
    tagline: 'Building modern web apps with React, Laravel & MongoDB',
    location: 'Mumbai, India',
    email: 'devchandiramani.dc@gmail.com',
    phone: '9028338338',
    github_username: username,
    website: `https://github.com/${username}`,
    bio: 'BE Information Technology student at Vivekanand Education Society Institute Of Technology (VESIT), Mumbai (CGPA 8.69/10.0) with hands-on experience in Full-Stack Web Development (React, Laravel, Java, MySQL, MongoDB) and QA Automation Testing (Selenium, Cypress, TestNG).',
    avatar_url: '',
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
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname;

    try {
      // 1. Health check
      if (path === '/api/health') {
        return json({ status: 'ok', runtime: 'cloudflare-workers', db: env.DB ? 'd1' : 'stateless' });
      }

      // 2. Get portfolio
      if (path === '/api/portfolio' && request.method === 'GET') {
        const fallback = defaultPortfolio(env.GITHUB_USERNAME || 'devchandiramanidc');
        if (!env.DB) return json(fallback);

        const row = await env.DB.prepare('SELECT data FROM portfolios WHERE slug = ?')
          .bind('default')
          .first();

        if (!row) {
          await env.DB.prepare('INSERT INTO portfolios (slug, data, updated_at) VALUES (?, ?, ?)')
            .bind('default', JSON.stringify(fallback), new Date().toISOString())
            .run();
          return json(fallback);
        }
        return json(JSON.parse(row.data));
      }

      // 3. Update portfolio (protected so public visitors cannot overwrite owner profile)
      if (path === '/api/portfolio' && request.method === 'PUT') {
        const adminHeader = request.headers.get('X-Admin-Secret') || '';
        if (!env.ADMIN_SECRET || adminHeader !== env.ADMIN_SECRET) {
          return json({ message: 'Forbidden: admin secret required to modify global portfolio.' }, 403);
        }
        const body = await request.json();
        const fallback = defaultPortfolio(env.GITHUB_USERNAME || 'devchandiramanidc');

        let current = fallback;
        if (env.DB) {
          const row = await env.DB.prepare('SELECT data FROM portfolios WHERE slug = ?')
            .bind('default')
            .first();
          if (row) current = JSON.parse(row.data);
          const merged = { ...current, ...body };
          await env.DB.prepare(
            'INSERT INTO portfolios (slug, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(slug) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at'
          )
            .bind('default', JSON.stringify(merged), new Date().toISOString())
            .run();
          return json({ portfolio: merged });
        }
        return json({ portfolio: { ...current, ...body } });
      }

      // 4. GitHub repos proxy with Cloudflare Edge Cache
      if (path === '/api/github/repos' && request.method === 'GET') {
        const username = (url.searchParams.get('username') || env.GITHUB_USERNAME || 'devchandiramanidc').trim();
        const refresh = url.searchParams.get('refresh') === '1';

        const cacheKey = new Request(`https://portfolio-os-cache.local/github/${username.toLowerCase()}`);
        const cache = caches.default;

        if (!refresh) {
          const cached = await cache.match(cacheKey);
          if (cached) {
            const payload = await cached.json();
            return json({ ...payload, source: 'cloudflare-edge-cache' });
          }
        }

        const headers = {
          'User-Agent': 'Portfolio-OS-Cloudflare-Worker',
          Accept: 'application/vnd.github+json',
        };
        if (env.GITHUB_TOKEN) {
          headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
        }

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30&type=owner`, { headers }),
        ]);

        if (!userRes.ok) {
          return json({ message: `GitHub API error: ${userRes.status}` }, userRes.status === 404 ? 404 : 502);
        }

        const user = await userRes.json();
        const repos = reposRes.ok ? await reposRes.json() : [];

        const payload = {
          source: 'github-api',
          user: {
            login: user.login,
            name: user.name,
            avatar_url: user.avatar_url,
            bio: user.bio,
            public_repos: user.public_repos,
            followers: user.followers,
            following: user.following,
            html_url: user.html_url,
          },
          repos: Array.isArray(repos)
            ? repos.map((r) => ({
                id: r.id,
                name: r.name,
                description: r.description,
                html_url: r.html_url,
                homepage: r.homepage,
                language: r.language,
                stargazers_count: r.stargazers_count || 0,
                forks_count: r.forks_count || 0,
                fork: Boolean(r.fork),
                topics: r.topics || [],
                updated_at: r.updated_at,
              }))
            : [],
        };

        const cacheRes = new Response(JSON.stringify(payload), {
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=900' },
        });
        ctx.waitUntil(cache.put(cacheKey, cacheRes));

        return json(payload);
      }

      // 5. Contact messages (saves to D1 + optional email forwarding via Web3Forms / Resend)
      if (path === '/api/contact' && request.method === 'POST') {
        const body = await request.json();
        if (!body.name || !body.email || !body.subject || !body.message) {
          return json({ message: 'All fields are required.' }, 422);
        }
        const createdAt = new Date().toISOString();
        if (env.DB) {
          await env.DB.prepare(
            'INSERT INTO contact_messages (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)'
          )
            .bind(body.name, body.email, body.subject, body.message, createdAt)
            .run();
        }

        // Optional real email notification to owner
        let emailStatus = 'not_configured';
        if (env.WEB3FORMS_KEY) {
          try {
            const wfRes = await fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'User-Agent': 'Portfolio-OS-Cloudflare-Worker',
              },
              body: JSON.stringify({
                access_key: env.WEB3FORMS_KEY,
                name: body.name,
                email: body.email,
                subject: `[Portfolio OS] ${body.subject}`,
                message: body.message,
              }),
            });
            const wfJson = await wfRes.json().catch(() => ({}));
            emailStatus = wfRes.ok && wfJson.success ? 'sent' : `web3forms_error_${wfRes.status}`;
          } catch (e) {
            emailStatus = `web3forms_exception`;
          }
        } else if (env.RESEND_API_KEY) {
          try {
            const rsRes = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${env.RESEND_API_KEY}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                from: 'Portfolio OS <onboarding@resend.dev>',
                to: [env.OWNER_EMAIL || 'devchandiramani.dc@gmail.com'],
                reply_to: body.email,
                subject: `[Portfolio OS] ${body.subject}`,
                text: `From: ${body.name} (${body.email})\n\n${body.message}`,
              }),
            });
            emailStatus = rsRes.ok ? 'sent' : `resend_error_${rsRes.status}`;
          } catch (e) {
            emailStatus = 'resend_exception';
          }
        }

        return json({ status: 'ok', email_status: emailStatus, data: { ...body, created_at: createdAt } }, 201);
      }

      if (path === '/api/messages' && request.method === 'GET') {
        const adminHeader = request.headers.get('X-Admin-Secret') || '';
        if (!env.ADMIN_SECRET || adminHeader !== env.ADMIN_SECRET) {
          return json({ message: 'Forbidden: admin secret required.' }, 403);
        }
        if (!env.DB) return json([]);
        const { results } = await env.DB.prepare(
          'SELECT id, name, email, subject, message, created_at FROM contact_messages ORDER BY id DESC LIMIT 25'
        ).all();
        return json(results || []);
      }

      return json({ message: 'Not found' }, 404);
    } catch (err) {
      return json({ message: err.message || 'Internal Worker Error' }, 500);
    }
  },
};
