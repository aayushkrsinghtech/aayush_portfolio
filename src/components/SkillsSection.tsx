import { Code2, Cpu, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming',
    icon: Code2,
    skills: [
      { name: 'Python', level: 85, color: 'from-amber-400 to-orange-500' },
      { name: 'C', level: 75, color: 'from-cyan-400 to-blue-500' },
      { name: 'Java (Basics)', level: 50, color: 'from-red-400 to-red-600' },
      { name: 'DSA', level: 60, color: 'from-emerald-400 to-teal-500' },
    ],
  },
  {
    title: 'AI & Data',
    icon: Cpu,
    skills: [
      { name: 'AI Foundations', level: 70, color: 'from-violet-400 to-purple-600' },
      { name: 'Basic NLP', level: 50, color: 'from-pink-400 to-rose-500' },
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: [
      { name: 'GitHub', level: 70, color: 'from-slate-400 to-slate-600' },
      { name: 'VS Code', level: 85, color: 'from-blue-400 to-indigo-500' },
      { name: 'SQLite', level: 65, color: 'from-cyan-400 to-sky-500' },
    ],
  },
];

const softSkills = [
  'Problem Solving',
  'Teamwork',
  'Adaptability',
  'Leadership',
  'Active Listening',
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 tech-grid opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="section-title">My Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="glass-card p-6 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-primary">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="glass-card p-8 glow-border">
          <h3 className="font-display font-semibold text-xl mb-6 text-center">
            Soft Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {softSkills.map((skill, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-primary/10 to-cyan-500/10 border border-primary/30 rounded-full text-sm font-medium hover:border-primary/60 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
