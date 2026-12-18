import React from 'react';
import { MapPin, Mail, Phone, Code2, ExternalLink, Briefcase, Award, GraduationCap } from 'lucide-react';

export default function AboutApp({ portfolio, githubUser, repos, darkMode, accentColor, onOpenApp }) {
  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const cardBg = darkMode ? 'bg-[#252528]' : 'bg-[#f8f9fa]';
  const mutedText = darkMode ? 'text-gray-400' : 'text-gray-600';

  const avatar = githubUser?.avatar_url || portfolio?.avatar_url;
  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {/* Header Banner */}
      <div className={`p-5 border ${borderCls} ${cardBg} flex flex-col sm:flex-row items-start sm:items-center gap-5`}>
        <div
          style={{ borderColor: accentColor || '#0078D7' }}
          className="w-24 h-24 rounded-full border-2 overflow-hidden shrink-0 bg-sky-600/20 flex items-center justify-center"
        >
          {avatar ? (
            <img src={avatar} alt={portfolio?.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl font-light">{(portfolio?.name || 'D').charAt(0)}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-light tracking-tight">{portfolio?.name}</h1>
          <p className="text-sm font-medium text-sky-400 mt-0.5">{portfolio?.title}</p>
          <p className={`text-xs mt-2 leading-relaxed ${mutedText}`}>
            {portfolio?.bio || githubUser?.bio}
          </p>

          <div className={`flex flex-wrap items-center gap-4 mt-3 text-xs ${mutedText}`}>
            {portfolio?.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {portfolio.location}
              </span>
            )}
            {portfolio?.email && (
              <button
                type="button"
                onClick={() => onOpenApp('mail')}
                className="flex items-center gap-1 hover:text-sky-400 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" /> {portfolio.email}
              </button>
            )}
            {portfolio?.phone && (
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> {portfolio.phone}
              </span>
            )}
            <a
              href={`https://github.com/${portfolio?.github_username || 'octocat'}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-sky-400"
            >
              <Code2 className="w-3.5 h-3.5" /> @{portfolio?.github_username || 'octocat'}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* GitHub Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Public Repos', value: githubUser?.public_repos ?? repos.length, color: '#0078D7' },
          { label: 'Total Stars', value: totalStars, color: '#FFB900' },
          { label: 'Followers', value: githubUser?.followers ?? '—', color: '#107C10' },
          { label: 'Following', value: githubUser?.following ?? '—', color: '#881798' },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{ borderTopColor: stat.color, borderTopWidth: '3px' }}
            className={`p-3.5 border ${borderCls} ${cardBg}`}
          >
            <div className={`text-[11px] uppercase tracking-wider ${mutedText}`}>{stat.label}</div>
            <div className="text-2xl font-light mt-1">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
          <Award className="w-4 h-4 text-sky-400" />
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(portfolio?.skills || []).map((skill) => (
            <div key={skill.name} className={`p-3 border ${borderCls} ${cardBg}`}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium">{skill.name}</span>
                <span className={mutedText}>{skill.level}%</span>
              </div>
              <div className={`h-1.5 w-full ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`}>
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${skill.level}%`,
                    backgroundColor: accentColor || '#0078D7',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-sky-400" />
          Experience
        </h2>
        <div className="space-y-2.5">
          {(portfolio?.experience || []).map((exp, idx) => (
            <div key={idx} className={`p-4 border ${borderCls} ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold text-sm">{exp.role}</div>
                <div className="text-xs px-2 py-0.5 bg-sky-500/15 text-sky-400">
                  {exp.period}
                </div>
              </div>
              <div className={`text-xs mt-0.5 ${mutedText}`}>{exp.company}</div>
              <p className={`text-xs mt-2 leading-relaxed ${mutedText}`}>{exp.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      {portfolio?.education && portfolio.education.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            Education
          </h2>
          <div className="space-y-2.5">
            {portfolio.education.map((ed, idx) => (
              <div key={idx} className={`p-4 border ${borderCls} ${cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-sm">{ed.degree}</div>
                  <div className="text-xs px-2 py-0.5 bg-emerald-500/15 text-emerald-400">
                    {ed.period}
                  </div>
                </div>
                <div className={`text-xs mt-0.5 ${mutedText}`}>{ed.institution}</div>
                <div className="text-xs mt-1.5 text-sky-400">{ed.score}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
