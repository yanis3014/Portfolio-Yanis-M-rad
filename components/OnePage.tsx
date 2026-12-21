'use client';

import { useState } from 'react';
import Bands from './Bands';
import Contact from './Contact';
import Hero from './Hero';
import Others from './Others';
import Profile from './Profile';
import ProjectSheet from './ProjectSheet';
import Testimonials from './Testimonials';
import { useLocale } from '@/contexts/LocaleContext';
import type { Project } from '@/data/projects';

export default function OnePage() {
  const { m } = useLocale();
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <>
      <Hero />
      <section id="projets" aria-labelledby="projets-titre">
        <h2 id="projets-titre" className="sr-only">
          {m.projects.title}
        </h2>
        <Bands onOpen={setOpen} />
        <Others onOpen={setOpen} />
      </section>
      <Profile onOpen={setOpen} />
      <Testimonials />
      <Contact />
      <ProjectSheet project={open} onClose={() => setOpen(null)} />
    </>
  );
}
