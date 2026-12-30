import React from 'react';
import {
  Sun,
  Users,
  Sparkles,
  BookOpen,
  Mic,
  Trophy,
  Compass,
} from 'lucide-react';
import { LotusDivider } from './LotusMotif';
import morningSanghaImg from '../assets/images/feat_morning_sangha_1798665497765.webp';
import sundayCommunityImg from '../assets/images/feat_sunday_community_1798665500791.webp';
import meditationLibraryImg from '../assets/images/feat_meditation_library_1798665499712.webp';
import growthStudyImg from '../assets/images/vision_growth_study_1798664925173.webp';
import guestLecturesImg from '../assets/images/feat_guest_lectures_1798665500205.webp';
import gamificationImg from '../assets/images/feat_gamification_habits_1798665501310.webp';
import journalImg from '../assets/images/vision_mindfulness_journal_1798664924845.webp';

interface FeatureCard {
  id: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
  icon: React.ComponentType<{ className?: string }>;
  featured?: boolean;
}

const features: FeatureCard[] = [
  {
    id: 'feature-morning-sangha',
    heading: 'Daily Monk Morning Sessions',
    description:
      'Begin your mornings with mindfulness, meditation and meaningful conversations. Build a consistent practice with our daily 30-minute Monk Morning Sangha sessions.',
    image: morningSanghaImg,
    alt: 'Peaceful sunrise meditation overlooking misty emerald hills',
    icon: Sun,
  },
  {
    id: 'feature-sunday-live',
    heading: 'Sunday Live Community Sessions',
    description:
      'Come together every Sunday for live learning, meaningful discussions, personal growth and collective transformation.',
    image: sundayCommunityImg,
    alt: 'Warm online community video gathering for weekly Sunday live sessions',
    icon: Users,
  },
  {
    id: 'feature-meditation-library',
    heading: 'Mindfulness & Meditation Library',
    description:
      'Explore guided meditations, mindfulness practices and practical techniques to develop greater awareness, calmness and inner clarity.',
    image: meditationLibraryImg,
    alt: 'Serene meditation cushion, singing bowl, and soft golden lighting',
    icon: Sparkles,
  },
  {
    id: 'feature-monthly-courses',
    heading: 'Fresh Learning Every Month',
    description:
      'Discover new courses every month covering Buddhist wisdom, personal development, mindfulness and practical transformation.',
    image: growthStudyImg,
    alt: 'Curated study books, brass compass, and glowing amber desk lamp',
    icon: BookOpen,
  },
  {
    id: 'feature-guest-lectures',
    heading: 'Monthly Guest Lectures',
    description:
      'Learn from experienced speakers, coaches and experts through exclusive monthly guest sessions and insightful conversations.',
    image: guestLecturesImg,
    alt: 'Online masterclass speaker studio desk with warm golden bokeh',
    icon: Mic,
  },
  {
    id: 'feature-gamification',
    heading: 'Challenges, Habits & Gamification',
    description:
      'Stay consistent through engaging monthly challenges, habit tracking, community participation and gamified personal growth activities.',
    image: gamificationImg,
    alt: 'Emerald and gold habit tracker notebook with brass hourglass and medal',
    icon: Trophy,
  },
  {
    id: 'feature-daily-manifestation',
    heading: 'Manifest Daily With Us',
    description:
      'Build clarity around your intentions, nurture empowering beliefs and create a consistent daily manifestation practice with the community.',
    image: journalImg,
    alt: 'New Year 2027 intention journal, wooden mala beads, and warm tea',
    icon: Compass,
    featured: true,
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience-section"
      className="relative py-14 sm:py-20 lg:py-22 px-4 sm:px-6 lg:px-8 ivory-sanctuary-band border-y-2 border-[#C6A15B]/45 overflow-hidden scroll-mt-16"
      aria-label="Discover the Monkhood Club Experience"
    >
      {/* Subtle Ambient Corner Glows */}
      <div
        className="absolute -top-24 -right-24 w-[420px] h-[420px] bg-[radial-gradient(circle,rgba(198,161,91,0.18)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-[440px] h-[440px] bg-[radial-gradient(circle,rgba(18,60,50,0.14)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-14">
          <LotusDivider tone="forest" className="mb-4" />
          <h2 className="font-editorial text-[clamp(1.75rem,3.8vw,3.2rem)] font-bold uppercase tracking-[0.04em] leading-[1.12] text-[#0B3028] text-balance">
            Your Journey of Transformation Starts Here
          </h2>
          <p className="mt-3 sm:mt-4 text-[14px] sm:text-base lg:text-[17px] leading-[1.65] text-[#252525]/82 max-w-2xl mx-auto">
            More than a membership. A community, a practice and a journey towards becoming your best self.
          </p>
        </div>

        {/* First 6 Feature Cards — Balanced 3-Column Desktop / Compact 2-Column Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">
          {features.slice(0, 6).map(feature => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.id}
                id={feature.id}
                className="group rounded-[20px] p-[2px] bg-gradient-to-b from-[#C6A15B]/80 via-[#C6A15B]/35 to-[#123C32]/40 shadow-[0_18px_45px_-22px_rgba(11,48,40,0.45)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="h-full rounded-[18px] overflow-hidden bg-[#07231C] text-[#F7F1E5] flex flex-col">
                  {/* Feature Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0B3028]">
                    <img
                      src={feature.image}
                      alt={feature.alt}
                      width={960}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#07231C] via-transparent to-transparent opacity-80 pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-3.5 w-9 h-9 rounded-xl bg-[#07231C]/90 border border-[#F0DCA6]/65 flex items-center justify-center shadow-[0_0_16px_rgba(198,161,91,0.35)]">
                      <Icon className="w-4 h-4 text-[#F0DCA6]" />
                    </div>
                  </div>

                  {/* Feature Copy */}
                  <div className="p-4 sm:p-5 lg:p-6 flex-1 flex flex-col">
                    <h3 className="font-editorial text-xl sm:text-[1.45rem] font-bold gold-text-gradient leading-snug mb-2">
                      {feature.heading}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] leading-[1.6] text-[#F7F1E5]/82">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Feature 7 — Signature Horizontal Spotlight Card on Desktop, Matching Vertical Card on Mobile */}
        {(() => {
          const last = features[6];
          const Icon = last.icon;
          return (
            <article
              id={last.id}
              className="group mt-4 sm:mt-6 lg:mt-8 rounded-[22px] p-[2px] bg-gradient-to-r from-[#C6A15B]/85 via-[#FAF0CE]/75 to-[#C6A15B]/85 shadow-[0_22px_55px_-22px_rgba(11,48,40,0.5)] max-w-4xl mx-auto transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="rounded-[20px] overflow-hidden bg-[#07231C] text-[#F7F1E5] grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="relative md:col-span-5 aspect-[4/3] md:aspect-auto min-h-[200px] overflow-hidden bg-[#0B3028]">
                  <img
                    src={last.image}
                    alt={last.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#07231C]/75 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="md:col-span-7 p-5 sm:p-7 lg:p-9 flex flex-col justify-center">
                  <div className="w-10 h-10 rounded-xl bg-[#C6A15B]/18 border border-[#F0DCA6]/65 flex items-center justify-center mb-3.5 shadow-[0_0_16px_rgba(198,161,91,0.3)]">
                    <Icon className="w-5 h-5 text-[#F0DCA6]" />
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold gold-text-gradient leading-snug mb-2.5">
                    {last.heading}
                  </h3>
                  <p className="text-[13.5px] sm:text-[15px] leading-[1.68] text-[#F7F1E5]/85">
                    {last.description}
                  </p>
                </div>
              </div>
            </article>
          );
        })()}

        <LotusDivider tone="forest" className="mt-10 sm:mt-12" />
      </div>
    </section>
  );
};
