import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
import { Code2, Server, LineChart, Palette, Layers } from 'lucide-react';

const category = [
  { label: 'Frontend Developer', icon: Code2 },
  { label: 'Backend Developer', icon: Server },
  { label: 'Data Science', icon: LineChart },
  { label: 'Graphic Designer', icon: Palette },
  { label: 'FullStack Developer', icon: Layers },
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate('/browse');
  };

  return (
    <section className="mx-auto my-16 max-w-5xl px-2">
      <h2 className="mb-6 text-center font-display text-xl font-bold text-foreground sm:text-2xl">
        Browse by <span className="text-brand">Category</span>
      </h2>
      <Carousel className="px-10">
        <CarouselContent className="-ml-4">
          {category.map(({ label, icon: Icon }) => (
            <CarouselItem key={label} className="pl-4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
              <button
                onClick={() => searchJobHandler(label)}
                className="flex w-full flex-col items-center gap-3 rounded-2xl border border-border bg-white p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md hover:shadow-brand/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-medium text-foreground">{label}</span>
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
};

export default CategoryCarousel;
