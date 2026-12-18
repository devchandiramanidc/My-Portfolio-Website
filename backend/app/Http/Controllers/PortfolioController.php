<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Models\GithubCache;
use App\Models\Portfolio;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class PortfolioController extends Controller
{
    private function defaultPortfolioData(): array
    {
        return [
            'slug' => 'default',
            'name' => 'Dev Chandiramani',
            'title' => 'Full-Stack Developer & QA Engineer',
            'tagline' => 'Building modern web apps with React, Laravel & MongoDB',
            'location' => 'Mumbai, India',
            'email' => 'devchandiramani.dc@gmail.com',
            'phone' => '9028338338',
            'github_username' => env('GITHUB_USERNAME', 'devchandiramanidc'),
            'website' => 'https://github.com/' . env('GITHUB_USERNAME', 'devchandiramanidc'),
            'bio' => 'BE Information Technology student at Vivekanand Education Society Institute Of Technology (VESIT), Mumbai (CGPA 8.69/10.0) with hands-on experience in Full-Stack Web Development (React, Laravel, Java, MySQL, MongoDB) and QA Automation Testing (Selenium, Cypress, TestNG).',
            'avatar_url' => '',
            'wallpaper' => 'win10-hero',
            'accent_color' => '#0078D7',
            'dark_mode' => true,
            'skills' => [
                ['name' => 'React & JavaScript', 'level' => 92, 'category' => 'Libraries & Languages'],
                ['name' => 'Laravel & PHP', 'level' => 88, 'category' => 'Frameworks'],
                ['name' => 'Java & JDBC', 'level' => 85, 'category' => 'Languages'],
                ['name' => 'Tailwind CSS & Bootstrap', 'level' => 90, 'category' => 'Frameworks'],
                ['name' => 'MySQL & MongoDB', 'level' => 86, 'category' => 'Databases'],
                ['name' => 'Selenium, Cypress & TestNG', 'level' => 88, 'category' => 'QA & Testing'],
            ],
            'experience' => [
                [
                    'role' => 'QA Engineer Intern',
                    'company' => 'The Lonely Bag',
                    'period' => 'September 2025 - November 2025',
                    'summary' => 'Performed manual and automated testing, identified defects, and ensured application quality through structured test cases.',
                ],
                [
                    'role' => 'Web Developer Intern',
                    'company' => 'Insys Technologies',
                    'period' => 'June 2023 - July 2023',
                    'summary' => 'Developed and maintained responsive web applications while optimizing performance and user experience using modern web technologies.',
                ],
            ],
            'education' => [
                [
                    'degree' => 'Bachelor of Engineering in Information Technology',
                    'institution' => 'Vivekanand Education Society Institute Of Technology, Mumbai',
                    'period' => 'Expected Graduation: June 2027',
                    'score' => 'Current CGPA: 8.69 / 10.0 | Average CGPA: 8.85 / 10.0',
                ],
                [
                    'degree' => 'Diploma in Computer Engineering',
                    'institution' => 'Vivekanand Education Society Polytechnic',
                    'period' => 'June 2022',
                    'score' => 'Percentage: 82.17%',
                ],
            ],
            'resume_projects' => [
                [
                    'name' => 'CodeQuery',
                    'stack' => 'PHP, Laravel, Bootstrap, JavaScript',
                    'points' => [
                        'Built a Stack Overflow-like Q&A platform with posting, answering, and notifications',
                        'Implemented voting system (upvotes/downvotes, accepted answers)',
                        'Integrated authentication using Laravel Breeze and responsive UI',
                    ],
                ],
                [
                    'name' => 'MyWeather Web App',
                    'stack' => 'React, Vite, OpenWeather API',
                    'points' => [
                        'Developed a real-time weather app with city-based search functionality',
                        'Displayed key data like temperature, humidity, and wind speed using API',
                        'Used React Hooks (useState, useEffect) and MUI for UI',
                    ],
                ],
                [
                    'name' => 'Automation Testing',
                    'stack' => 'Selenium, Cypress, TestNG, JUnit',
                    'points' => [
                        'Automated end-to-end test cases for web applications using Selenium & Cypress',
                        'Performed functional, regression, and cross-browser testing',
                        'Implemented data-driven testing frameworks using TestNG/JUnit',
                    ],
                ],
                [
                    'name' => 'EduTrack',
                    'stack' => 'Java, JDBC, MySQL',
                    'points' => [
                        'Built a CRUD-based student management system using JDBC',
                        'Implemented features like registration, course allocation, and marks tracking',
                        'Applied OOP principles for modular design',
                    ],
                ],
            ],
        ];
    }

    public function show(): JsonResponse
    {
        $portfolio = Portfolio::where('slug', 'default')->first();
        if (!$portfolio) {
            $portfolio = Portfolio::create($this->defaultPortfolioData());
        }
        return response()->json($portfolio);
    }

    public function update(Request $request): JsonResponse
    {
        $portfolio = Portfolio::where('slug', 'default')->first();
        if (!$portfolio) {
            $portfolio = Portfolio::create($this->defaultPortfolioData());
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:120',
            'title' => 'sometimes|string|max:120',
            'tagline' => 'sometimes|nullable|string|max:255',
            'location' => 'sometimes|nullable|string|max:120',
            'email' => 'sometimes|nullable|email|max:120',
            'phone' => 'sometimes|nullable|string|max:30',
            'github_username' => 'sometimes|string|max:80',
            'website' => 'sometimes|nullable|string|max:255',
            'bio' => 'sometimes|nullable|string|max:2000',
            'avatar_url' => 'sometimes|nullable|string|max:500',
            'wallpaper' => 'sometimes|string|max:60',
            'accent_color' => 'sometimes|string|max:20',
            'dark_mode' => 'sometimes|boolean',
            'skills' => 'sometimes|array',
            'experience' => 'sometimes|array',
            'education' => 'sometimes|array',
            'resume_projects' => 'sometimes|array',
        ]);

        $portfolio->fill($validated);
        $portfolio->save();

        return response()->json(['portfolio' => $portfolio]);
    }

    public function githubRepos(Request $request): JsonResponse
    {
        $portfolio = Portfolio::where('slug', 'default')->first();
        $username = trim((string) $request->query('username', $portfolio->github_username ?? env('GITHUB_USERNAME', 'octocat')));
        $refresh = $request->boolean('refresh', false);

        if ($username === '') {
            return response()->json(['message' => 'GitHub username is required.'], 422);
        }

        $cached = GithubCache::where('username', strtolower($username))->first();
        if (!$refresh && $cached && isset($cached->fetched_at) && now()->diffInMinutes($cached->fetched_at) < 15) {
            return response()->json([
                'source' => 'mongodb-cache',
                'user' => $cached->user,
                'repos' => $cached->repos ?? [],
            ]);
        }

        $headers = [
            'User-Agent' => 'Portfolio-OS-Laravel',
            'Accept' => 'application/vnd.github+json',
        ];
        if ($token = env('GITHUB_TOKEN')) {
            $headers['Authorization'] = 'Bearer ' . $token;
        }

        $userResp = Http::withHeaders($headers)->timeout(10)->get("https://api.github.com/users/{$username}");
        if ($userResp->failed()) {
            if ($cached) {
                return response()->json([
                    'source' => 'mongodb-cache-fallback',
                    'user' => $cached->user,
                    'repos' => $cached->repos ?? [],
                ]);
            }
            return response()->json([
                'message' => 'GitHub API error: ' . ($userResp->json('message') ?? $userResp->status()),
            ], $userResp->status() === 404 ? 404 : 502);
        }

        $reposResp = Http::withHeaders($headers)->timeout(10)->get("https://api.github.com/users/{$username}/repos", [
            'sort' => 'updated',
            'per_page' => 30,
            'type' => 'owner',
        ]);

        $user = $userResp->json();
        $repos = $reposResp->successful() ? $reposResp->json() : [];

        GithubCache::updateOrCreate(
            ['username' => strtolower($username)],
            [
                'user' => [
                    'login' => $user['login'] ?? $username,
                    'name' => $user['name'] ?? $username,
                    'avatar_url' => $user['avatar_url'] ?? '',
                    'bio' => $user['bio'] ?? '',
                    'public_repos' => $user['public_repos'] ?? count($repos),
                    'followers' => $user['followers'] ?? 0,
                    'following' => $user['following'] ?? 0,
                    'html_url' => $user['html_url'] ?? "https://github.com/{$username}",
                ],
                'repos' => array_map(fn ($r) => [
                    'id' => $r['id'],
                    'name' => $r['name'],
                    'description' => $r['description'],
                    'html_url' => $r['html_url'],
                    'homepage' => $r['homepage'],
                    'language' => $r['language'],
                    'stargazers_count' => $r['stargazers_count'] ?? 0,
                    'forks_count' => $r['forks_count'] ?? 0,
                    'fork' => $r['fork'] ?? false,
                    'topics' => $r['topics'] ?? [],
                    'updated_at' => $r['updated_at'],
                ], is_array($repos) ? $repos : []),
                'fetched_at' => now(),
            ]
        );

        $fresh = GithubCache::where('username', strtolower($username))->first();

        return response()->json([
            'source' => 'github-api',
            'user' => $fresh->user,
            'repos' => $fresh->repos ?? [],
        ]);
    }

    public function storeContact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:150',
            'subject' => 'required|string|max:200',
            'message' => 'required|string|max:3000',
        ]);

        $msg = ContactMessage::create($validated);

        return response()->json([
            'status' => 'ok',
            'data' => $msg,
        ], 201);
    }

    public function listMessages(): JsonResponse
    {
        $messages = ContactMessage::orderBy('created_at', 'desc')->take(25)->get();
        return response()->json($messages);
    }
}
