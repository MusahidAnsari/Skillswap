import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, CalendarCheck, Sparkles, BookOpen, MessageCircle } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  const steps = [
    { icon: Users, title: 'Find your people', text: 'Explore skills and connect with people who match your goals.' },
    { icon: CalendarCheck, title: 'Make a plan', text: 'Choose a time and shape a focused session around what you want to learn.' },
    { icon: Sparkles, title: 'Grow together', text: 'Teach, learn, earn credits, and build a reputation for being useful.' },
  ];

  const skills = [
    ['UI / UX Design', 'Product & craft'],
    ['Web Development', 'Code & systems'],
    ['Photography', 'Light & composition'],
    ['Spanish', 'Conversation'],
  ];

  return (
    <div className="min-h-screen bg-[#f6f4ed] dark:bg-gray-900">
      <section className="pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[1.12fr_.88fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d8dfd5] bg-white px-4 py-2 text-sm font-semibold text-[#527068] mb-7 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#e66f4f]" />
                Community-powered learning
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-normal text-[#18312d] dark:text-white leading-[0.98] mb-7">
                Learn from people.<br />
                <span className="italic text-[#176b62]">Share what you know.</span>
              </h1>
              <p className="text-lg sm:text-xl text-[#687873] dark:text-gray-400 leading-relaxed max-w-xl mb-9">
                A more human way to learn: meet skilled people, exchange practical knowledge, and grow through real conversations.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate('/register')}
                  className="px-7 py-4 bg-[#176b62] text-white text-base font-semibold rounded-xl hover:bg-[#10564f] inline-flex items-center justify-center shadow-sm"
                >
                  Join the community
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate('/skills')}
                  className="px-7 py-4 bg-white text-[#18312d] text-base font-semibold rounded-xl border border-[#d8dfd5] hover:border-[#176b62] inline-flex items-center justify-center"
                >
                  <BookOpen className="mr-2 w-5 h-5" />
                  Explore skills
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-5 -left-5 w-28 h-28 rounded-full bg-[#e66f4f]/10" />
              <div className="relative bg-[#dfe8df] rounded-[28px] p-5 sm:p-8">
                <div className="bg-[#fffdf8] rounded-[20px] p-6 sm:p-8 border border-white shadow-[0_20px_60px_rgba(34,74,64,.12)]">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#7a8983] font-bold mb-2">Live session</p>
                      <h2 className="text-2xl text-[#18312d]">Design your first portfolio</h2>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-[#176b62] text-white flex items-center justify-center">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    {skills.map(([name, category], index) => (
                      <div key={name} className="flex items-center gap-4 rounded-xl border border-[#e4e8df] px-4 py-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${index === 0 ? 'bg-[#18312d] text-white' : 'bg-[#edf3ed] text-[#176b62]'}`}>
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-[#18312d]">{name}</p>
                          <p className="text-sm text-[#7a8983]">{category}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#98a69f]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#dde3dc] bg-white/70 dark:bg-gray-800/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#dde3dc]">
            {[['10K+', 'Active learners'], ['500+', 'Skills shared'], ['50K+', 'Sessions completed'], ['4.9/5', 'Community rating']].map(([value, label]) => (
              <div key={label} className="py-7 sm:py-9 text-center first:pl-0">
                <p className="text-2xl sm:text-3xl font-serif font-semibold text-[#18312d] dark:text-white">{value}</p>
                <p className="mt-1 text-sm text-[#687873] dark:text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12">
            <p className="text-sm uppercase tracking-[0.18em] font-bold text-[#e66f4f] mb-3">How it works</p>
            <h2 className="text-4xl sm:text-5xl text-[#18312d] dark:text-white font-normal">From curiosity to confidence.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {steps.map((step, index) => (
              <article key={step.title} className="bg-[#fffdf8] dark:bg-gray-800 border border-[#dde3dc] dark:border-gray-700 rounded-[20px] p-7 sm:p-8">
                <div className="flex items-center justify-between mb-12">
                  <div className="w-12 h-12 rounded-full bg-[#edf3ed] dark:bg-gray-700 flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-[#176b62]" />
                  </div>
                  <span className="font-serif text-3xl text-[#c9d3cb]">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-[#18312d] dark:text-white mb-3">{step.title}</h3>
                <p className="text-[#687873] dark:text-gray-400 leading-relaxed">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-[#18312d] rounded-[24px] px-7 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] font-bold text-[#a8c3b9] mb-3">Start small</p>
              <h2 className="text-3xl sm:text-4xl text-white font-normal max-w-xl">Your next skill might come from a 30-minute conversation.</h2>
            </div>
            <button
              onClick={() => navigate('/register')}
              className="shrink-0 px-7 py-4 bg-[#e66f4f] text-white font-semibold rounded-xl hover:bg-[#d65d40] inline-flex items-center"
            >
              Create your profile
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
