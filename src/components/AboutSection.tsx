import { GraduationCap, Target, Lightbulb, Code2 } from 'lucide-react';

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'B.Tech CSE at SRMU, Lucknow',
    detail: '2023-2027',
  },
  {
    icon: Code2,
    title: 'Focus',
    description: 'Software Development & AI',
    detail: 'Python, OpenCV, DSA',
  },
  {
    icon: Target,
    title: 'Goal',
    description: 'Building Intelligent Solutions',
    detail: 'AI-Powered Applications',
  },
  {
    icon: Lightbulb,
    title: 'Passion',
    description: 'Problem Solving',
    detail: 'Continuous Learning',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-title">About Me</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Know Me <span className="gradient-text">Better</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a B.Tech Computer Science Engineering student at Shri Ramswaroop Memorial University (SRMU), Lucknow, with a deep passion for Software Development, Artificial Intelligence, and problem-solving.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My journey in tech is driven by curiosity and a constant desire to learn. I enjoy building projects using Python, OpenCV, and exploring AI tools to create intelligent solutions. Currently, I'm focused on strengthening my Data Structures & Algorithms skills while working on practical projects.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in learning by doing and am always ready to take on new challenges that push my boundaries. My goal is to become a proficient software developer who can contribute to meaningful projects and solve real-world problems.
            </p>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Let's Connect
                <span className="text-xl">→</span>
              </a>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-1">{item.description}</p>
                <p className="text-primary text-sm font-medium">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
