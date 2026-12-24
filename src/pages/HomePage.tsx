import { Link } from 'react-router-dom';
import { impactStats, impactCohort, impactSampleSize } from '../data/impactStats';
import { CountUp } from '../components/CountUp';
import { ArrowRight, BookOpen, Cpu, Hash, Quote } from 'lucide-react';

const testimonials = [
  { quote: 'I feel more confident and less intimidated by coding.', author: 'Student, March 2026 Cohort' },
  { quote: 'I went from no knowledge to actually being able to code something simple.', author: 'Student, April 2026 Cohort' },
  { quote: 'The tutors were very friendly and helpful! They were very welcoming and clear in explaining.', author: 'Student, March 2026 Cohort' },
  { quote: 'It really helped build my foundation in Python and the basic concepts.', author: 'Student, April 2026 Cohort' },
];
const pathways = [
  { title: 'Python Core', description: 'From your first line of code to building real applications.', icon: BookOpen, status: 'Accepting applications', tone: 'light' },
  { title: 'AI & Machine Learning', description: 'Explore machine learning, train models and build intelligent applications.', icon: Cpu, status: 'Coming soon', tone: 'dark' },
  { title: 'C++ & Algorithms', description: 'Build strong foundations in algorithms and computational thinking.', icon: Hash, status: 'Coming soon', tone: 'light' },
];
const assetBase = '/assets';

export function HomePage() {
  return (
    <div className="flex flex-col overflow-hidden">
      <section className="bg-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 md:pt-24 pb-0 text-center">
          <p className="text-[13px] font-semibold tracking-wide text-[#0066cc] mb-4">BIT BY BIT CODING · SINGAPORE</p>
          <h1 className="font-display text-[42px] sm:text-[56px] md:text-[68px] leading-[1.04] max-w-[900px] mx-auto text-[#1d1d1f]">
            A future built <span className="text-[#0066cc]">bit by bit.</span>
          </h1>
          <p className="text-[18px] sm:text-[21px] leading-relaxed text-[#6e6e73] max-w-[680px] mx-auto mt-6">
            Opening the doors of coding education for every youth. Free, structured, multi-year coding pathways for ages 13–22.
          </p>
          <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
            <Link to="/pathways" className="inline-flex items-center gap-2 rounded-full bg-[#0066cc] text-white px-6 py-3 text-[15px] hover:bg-[#0071e3] transition-colors">Explore pathways <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full text-[#0066cc] bg-white px-6 py-3 text-[15px] hover:bg-[#f0f0f2] transition-colors">Our story</Link>
          </div>
          <div className="mt-14 md:mt-20 max-w-[1000px] mx-auto">
            <img src={`${assetBase}/bootcamp_photo.webp`} alt="Students and volunteer tutors learning together at a Bit by Bit Coding session" className="w-full max-h-[520px] object-cover object-center rounded-t-[22px] shadow-[0_8px_36px_rgba(0,0,0,.13)]" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[#0066cc] text-[13px] font-semibold tracking-wide mb-3">OUR PURPOSE</p>
          <h2 className="font-display text-[34px] sm:text-[44px] md:text-[52px] leading-[1.08] max-w-[850px] mx-auto">Talent is everywhere. Opportunity should be, too.</h2>
          <p className="text-[#6e6e73] text-[17px] sm:text-[19px] leading-relaxed max-w-[760px] mx-auto mt-6">We believe learning to code is a right, not a privilege. Our volunteer tutors make high-quality, long-term coding education accessible to young people, one concept and one breakthrough at a time.</p>
          <div className="grid sm:grid-cols-3 gap-8 mt-12 text-left">
            <div><p className="text-[26px] font-semibold tracking-tight">Free, always.</p><p className="text-[#6e6e73] mt-2">No course fees. No hidden costs. Just the space and support to learn.</p></div>
            <div><p className="text-[26px] font-semibold tracking-tight">Built by volunteers.</p><p className="text-[#6e6e73] mt-2">A community of tutors who give their time to make a difference.</p></div>
            <div><p className="text-[26px] font-semibold tracking-tight">Rooted in Singapore.</p><p className="text-[#6e6e73] mt-2">Local support for young people finding their place in technology.</p></div>
          </div>
        </div>
      </section>

      <section className="bg-[#272729] text-white py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-[#8fc5ff] text-[13px] font-semibold tracking-wide mb-3">MEASURED IMPACT</p>
            <h2 className="font-display text-[34px] sm:text-[44px]">Small steps. Meaningful change.</h2>
            <p className="text-[#b7b7bd] text-[14px] mt-3">{impactCohort} cohort · {impactSampleSize} students surveyed</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="w-7 h-7 text-[#8fc5ff] mx-auto mb-4" />
                <CountUp value={stat.value} suffix={stat.suffix} className="block text-[42px] sm:text-[52px] font-semibold tracking-tight mb-2" />
                <p className="text-[#c7c7cc] text-[14px] leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12"><Link to="/impact" className="text-[#8fc5ff] inline-flex gap-2 items-center hover:underline">Explore our impact <ArrowRight className="w-4 h-4" /></Link></div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-16 md:py-24">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-[#0066cc] text-[13px] font-semibold tracking-wide mb-3">FIND YOUR STARTING POINT</p>
            <h2 className="font-display text-[36px] sm:text-[48px]">There is a path for every curious mind.</h2>
            <p className="text-[#6e6e73] mt-4 max-w-[650px] mx-auto">Learn with a structured roadmap, supportive tutors and a community that grows together.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {pathways.map((p, i) => <article key={p.title} className={`p-7 md:p-8 rounded-[18px] min-h-[280px] flex flex-col ${i === 1 ? 'bg-[#272729] text-white' : 'bg-white text-[#1d1d1f]'}`}>
              <p.icon className={`w-8 h-8 mb-8 ${i === 1 ? 'text-[#8fc5ff]' : 'text-[#0066cc]'}`} />
              <p className={`text-[12px] font-medium mb-2 ${i === 1 ? 'text-[#b7d9ff]' : 'text-[#0066cc]'}`}>{p.status}</p>
              <h3 className="text-[24px] font-semibold tracking-tight">{p.title}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${i === 1 ? 'text-[#c7c7cc]' : 'text-[#6e6e73]'}`}>{p.description}</p>
            </article>)}
          </div>
          <div className="text-center mt-10"><Link to="/pathways" className="text-[#0066cc] inline-flex items-center gap-2">See all learning pathways <ArrowRight className="w-4 h-4" /></Link></div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12"><p className="text-[#0066cc] text-[13px] font-semibold tracking-wide mb-3">IN THEIR WORDS</p><h2 className="font-display text-[36px] sm:text-[48px]">The best part is seeing it click.</h2></div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {testimonials.map((t, i) => <blockquote key={i} className="border-t border-[#e0e0e0] pt-6">
              <Quote className="w-5 h-5 text-[#0066cc] mb-4" />
              <p className="text-[19px] leading-relaxed tracking-tight">“{t.quote}”</p>
              <cite className="not-italic block text-[13px] text-[#6e6e73] mt-4">{t.author}</cite>
            </blockquote>)}
          </div>
          <div className="text-center mt-12"><Link to="/impact#stories" className="text-[#0066cc] inline-flex gap-2 items-center">More community stories <ArrowRight className="w-4 h-4" /></Link></div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[#0066cc] text-[13px] font-semibold tracking-wide mb-3">OUR COMMUNITY</p>
          <h2 className="font-display text-[36px] sm:text-[46px]">Made possible, together.</h2>
          <p className="text-[#6e6e73] max-w-[650px] mx-auto mt-4">We are grateful to the organisations and partners who believe every young person deserves the chance to learn.</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-5 mt-10 text-[14px] font-medium text-[#424245]">
            {['BAGUS Together', '*SCAPE', 'SGPO', 'Educado SDC', 'VJC', "Stick’Em", 'CSM Academy', 'Soristic', 'WeWork', 'Dibs', 'Club Rainbow', 'NVPC', 'Temasek Foundation', 'Tote Board'].map(name => <span key={name}>{name}</span>)}
          </div>
          <Link to="/partners" className="inline-flex items-center gap-2 text-[#0066cc] mt-8">Meet our partners <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>

      <section className="bg-[#272729] text-white py-20 md:py-28 text-center">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <p className="text-[#8fc5ff] text-[13px] font-semibold tracking-wide mb-4">YOUR NEXT CHAPTER STARTS HERE</p>
          <h2 className="font-display text-[40px] sm:text-[54px] md:text-[60px] leading-[1.04]">Curiosity is all you need to begin.</h2>
          <p className="text-[#c7c7cc] text-[17px] sm:text-[19px] mt-6">No prior experience required. Bring your questions, your ideas and a willingness to try.</p>
          <Link to="/apply" className="inline-flex items-center gap-2 rounded-full bg-[#2997ff] text-white px-7 py-3.5 mt-8 hover:bg-[#53aaff] transition-colors">Join the community <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
    </div>
  );
}
