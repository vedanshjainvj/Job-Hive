import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, Briefcase, Building2, Users } from 'lucide-react';

const popularSearches = ['Frontend Developer', 'Data Science', 'Backend Developer', 'UI/UX Designer'];

const stats = [
  { icon: Briefcase, value: '10k+', label: 'Active Jobs' },
  { icon: Building2, value: '2k+', label: 'Companies' },
  { icon: Users, value: '50k+', label: 'Candidates' },
];

const HeroSection = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate('/');
  };

  const quickSearch = (value) => {
    setQuery(value);
    dispatch(setSearchedQuery(value));
    navigate('/browse');
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-soft via-white to-white border border-brand-soft my-8">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-highlight/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 py-16 text-center sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-highlight shadow-sm ring-1 ring-brand-soft">
          <Sparkles className="h-4 w-4" />
          No. 1 Job Hunt Website
        </span>

        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
          Search, Apply &amp; Get Your <br className="hidden sm:block" />
          <span className="text-brand">Dream Job</span>
        </h1>

        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          JobHive connects candidates to dream jobs and recruiters to top talent with seamless
          applications and powerful hiring tools.
        </p>

        {/* Search bar */}
        <div className="flex w-full max-w-xl items-center gap-2 rounded-full border border-border bg-white p-2 pl-5 shadow-lg shadow-brand/5 focus-within:ring-2 focus-within:ring-brand/40">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search your dream job..."
            className="w-full border-none bg-transparent text-sm outline-none placeholder:text-muted-foreground sm:text-base"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchJobHandler()}
          />
          <button
            onClick={searchJobHandler}
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Search
          </button>
        </div>

        {/* Popular searches */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="text-muted-foreground">Popular:</span>
          {popularSearches.map((item) => (
            <button
              key={item}
              onClick={() => quickSearch(item)}
              className="rounded-full border border-border bg-white px-3 py-1 text-foreground transition-colors hover:border-brand hover:text-brand"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-6 grid w-full max-w-lg grid-cols-3 gap-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 rounded-2xl bg-white/70 p-4 ring-1 ring-brand-soft">
              <Icon className="h-5 w-5 text-brand" />
              <span className="text-xl font-bold text-foreground">{value}</span>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
