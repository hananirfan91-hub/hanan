import React, { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Project } from '../types';
import {
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  MoveHorizontal,
  LayoutGrid,
  GalleryHorizontalEnd,
} from 'lucide-react';

interface Project3DCarouselProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const CARD_GAP = 24;

export const Project3DCarousel: React.FC<Project3DCarouselProps> = ({
  projects,
  onSelectProject,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(380);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardWidth(Math.max(260, Math.min(340, Math.round(window.innerWidth - 56))));
      } else {
        setCardWidth(410);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (projects.length === 0) {
    return null;
  }

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const threshold = 45;
    if (info.offset.x < -threshold || info.velocity.x < -300) {
      nextSlide();
    } else if (info.offset.x > threshold || info.velocity.x > 300) {
      prevSlide();
    }
  };

  const targetX = -(activeIndex * (cardWidth + CARD_GAP) + cardWidth / 2);

  return (
    <div
      className="relative py-4 overflow-hidden select-none focus:outline-none"
      ref={containerRef}
      tabIndex={0}
      onKeyDown={(e) => {
        if (viewMode !== 'carousel') return;
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
      }}
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-[#63A9FF]">
            {viewMode === 'carousel'
              ? `Project ${activeIndex + 1} of ${projects.length}`
              : `Showing All ${projects.length} Projects`}
          </span>
          {viewMode === 'carousel' && (
            <>
              <span aria-hidden="true" className="hidden sm:inline text-[#AAB8CA]/60">
                &middot;
              </span>
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#AAB8CA]">
                <MoveHorizontal className="w-3.5 h-3.5 text-[#63A9FF]" />
                <span>Drag, swipe, or tap card to explore</span>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode((m) => (m === 'carousel' ? 'grid' : 'carousel'))}
            className="px-3 py-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#F4F7FB] hover:border-[#63A9FF] hover:text-[#8BC5FF] transition-colors cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-semibold"
          >
            {viewMode === 'carousel' ? (
              <>
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Show All ({projects.length})</span>
              </>
            ) : (
              <>
                <GalleryHorizontalEnd className="w-3.5 h-3.5" />
                <span>Carousel View</span>
              </>
            )}
          </button>

          {viewMode === 'carousel' && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                className="p-2.5 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
                aria-label="Previous Project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="p-2.5 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
                aria-label="Next Project"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              itemScope={project.seoTitle ? true : undefined}
              itemType={project.seoTitle ? 'https://schema.org/CreativeWork' : undefined}
              className="group surface-card surface-card-hover rounded-3xl p-6 cursor-pointer flex flex-col justify-between"
            >
              {project.seoTitle && <meta itemProp="name" content={project.seoTitle} />}
              {project.seoDescription && <meta itemProp="description" content={project.seoDescription} />}
              {project.seoTitle && <link itemProp="url" href={project.url} />}

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#63A9FF] font-bold">Project {project.number}</span>
                  <span className="text-[#AAB8CA] truncate">{project.category}</span>
                </div>

                {project.image && (
                  <div
                    className={`h-40 rounded-2xl overflow-hidden border border-[#344B69] relative group/img ${
                      project.preserveAspectRatio
                        ? 'bg-[#101827] flex items-center justify-center p-3'
                        : 'bg-[#101827]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      title={project.seoTitle || undefined}
                      width={project.preserveAspectRatio ? 1254 : 420}
                      height={project.preserveAspectRatio ? 1254 : 236}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const fallback = project.fallbackImage || '/nexapos.webp';
                        if (!e.currentTarget.src.endsWith(fallback)) {
                          e.currentTarget.src = fallback;
                        }
                      }}
                      className={
                        project.preserveAspectRatio
                          ? 'w-full h-full object-contain group-hover/img:scale-105 transition-transform duration-500 aspect-square'
                          : 'w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500 aspect-video'
                      }
                    />
                  </div>
                )}

                <h3 className="text-xl font-bold font-display text-[#F4F7FB] group-hover:text-[#63A9FF] transition-colors">
                  {project.title}
                </h3>

                <p className="text-[#B9D5F5] text-xs sm:text-sm line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#344B69] flex items-center justify-between gap-3 mt-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#63A9FF] hover:bg-[#8BC5FF] text-[#101827] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Explore Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2.5 rounded-xl bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5] hover:text-[#8BC5FF] hover:border-[#63A9FF] transition-colors"
                  aria-label={`Open ${project.title} live site`}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <>
          <div className="py-4 min-h-[440px] relative overflow-hidden">
            <div className="relative left-1/2 w-max">
              <motion.div
                className="flex items-center gap-6 w-max cursor-grab active:cursor-grabbing touch-pan-y"
                drag="x"
                dragConstraints={{ left: targetX, right: targetX }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                animate={{ x: targetX }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : {
                        type: 'spring',
                        stiffness: 260,
                        damping: 28,
                      }
                }
              >
                {projects.map((project, index) => {
                  const distance = index - activeIndex;
                  const isCenter = distance === 0;

                  const rotateY = shouldReduceMotion
                    ? 0
                    : Math.max(-16, Math.min(16, distance * -8));
                  const scale = isCenter ? 1 : Math.max(0.88, 1 - Math.abs(distance) * 0.06);
                  const opacity = isCenter ? 1 : Math.max(0.55, 1 - Math.abs(distance) * 0.22);

                  return (
                    <motion.div
                      key={project.id}
                      onClick={() => {
                        if (isCenter) {
                          onSelectProject(project);
                        } else {
                          setActiveIndex(index);
                        }
                      }}
                      animate={{
                        rotateY,
                        scale,
                        opacity,
                        transformPerspective: 1000,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : {
                              type: 'spring',
                              stiffness: 260,
                              damping: 28,
                            }
                      }
                      style={{
                        width: `${cardWidth}px`,
                      }}
                      itemScope={project.seoTitle ? true : undefined}
                      itemType={project.seoTitle ? 'https://schema.org/CreativeWork' : undefined}
                      className={`shrink-0 rounded-3xl p-6 border transition-colors duration-300 ${
                        isCenter
                          ? 'bg-[#263B58] border-[#63A9FF]/75 shadow-[0_20px_48px_rgba(8,13,24,0.8),0_0_28px_rgba(99,169,255,0.18)]'
                          : 'bg-[#263B58]/70 border-[#344B69] hover:border-[#63A9FF]/60'
                      }`}
                    >
                      {project.seoTitle && <meta itemProp="name" content={project.seoTitle} />}
                      {project.seoDescription && (
                        <meta itemProp="description" content={project.seoDescription} />
                      )}
                      {project.seoTitle && <link itemProp="url" href={project.url} />}

                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono">
                          <span className="text-[#63A9FF] font-bold">Project {project.number}</span>
                          <span className="text-[#AAB8CA] truncate">{project.category}</span>
                        </div>

                        {project.image && (
                          <div
                            className={`h-40 rounded-2xl overflow-hidden border border-[#344B69] relative group/img ${
                              project.preserveAspectRatio
                                ? 'bg-[#101827] flex items-center justify-center p-3'
                                : 'bg-[#101827]'
                            }`}
                          >
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              title={project.seoTitle || undefined}
                              width={project.preserveAspectRatio ? 1254 : 420}
                              height={project.preserveAspectRatio ? 1254 : 236}
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                const fallback = project.fallbackImage || '/nexapos.webp';
                                if (!e.currentTarget.src.endsWith(fallback)) {
                                  e.currentTarget.src = fallback;
                                }
                              }}
                              className={
                                project.preserveAspectRatio
                                  ? 'w-full h-full object-contain group-hover/img:scale-105 transition-transform duration-500 aspect-square'
                                  : 'w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500 aspect-video'
                              }
                            />
                          </div>
                        )}

                        <h3 className="text-xl font-bold font-display text-[#F4F7FB] hover:text-[#8BC5FF] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-[#B9D5F5] text-xs sm:text-sm line-clamp-3 leading-relaxed">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.slice(0, 4).map((tech, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-5 border-t border-[#344B69] flex items-center justify-between gap-3 mt-5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(project);
                          }}
                          className="px-4 py-2 rounded-xl bg-[#63A9FF] hover:bg-[#8BC5FF] text-[#101827] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>Explore Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2.5 rounded-xl bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5] hover:text-[#8BC5FF] hover:border-[#63A9FF] transition-colors"
                          aria-label={`Open ${project.title} live site`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {projects.map((p, idx) => (
              <button
                type="button"
                key={p.id}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx
                    ? 'w-8 bg-[#63A9FF]'
                    : 'w-2 bg-[#344B69] hover:bg-[#63A9FF]/60'
                }`}
                aria-label={`Go to project ${idx + 1}: ${p.title}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
