import React from 'react';
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job);
  const navigate = useNavigate();

  return (
    <section className="mx-auto my-20 max-w-7xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-4xl">
            <span className="text-brand">Latest &amp; Top</span> Job Openings
          </h2>
          <p className="mt-2 text-muted-foreground">
            Explore hand-picked roles from leading companies, updated in real time.
          </p>
        </div>
        <button
          onClick={() => navigate('/jobs')}
          className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-brand transition-colors hover:border-brand hover:bg-brand-soft"
        >
          View all jobs
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {allJobs.length <= 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-white py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft">
            <Search className="h-6 w-6 text-brand" />
          </div>
          <p className="font-medium text-foreground">No jobs available right now</p>
          <p className="text-sm text-muted-foreground">Check back soon — new openings are added every day.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allJobs?.slice(0, 6).map((job) => (
            <LatestJobCards key={job._id} job={job} />
          ))}
        </div>
      )}
    </section>
  );
};

export default LatestJobs;
