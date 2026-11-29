import React from 'react';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';
import { MapPin, Briefcase, IndianRupee } from 'lucide-react';

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();
  const companyName = job?.company?.name || 'Company';

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="group flex h-full cursor-pointer flex-col gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-lg font-bold text-brand">
          {companyName.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h2 className="truncate font-semibold text-foreground">{companyName}</h2>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {job?.location || job?.company?.location || 'India'}
          </p>
        </div>
      </div>

      <div className="flex-1">
        <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-brand">
          {job?.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{job?.description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary" className="gap-1 font-medium text-brand">
          <Briefcase className="h-3.5 w-3.5" />
          {job?.position} Positions
        </Badge>
        <Badge variant="secondary" className="font-medium text-highlight">
          {job?.jobType}
        </Badge>
        <Badge variant="secondary" className="gap-0.5 font-medium text-foreground">
          <IndianRupee className="h-3.5 w-3.5" />
          {job?.salary} LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCards;
