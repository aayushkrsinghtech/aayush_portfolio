import { Code, Brain, BookOpen, Users } from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Python Development',
    description: 'Building automation scripts, tools, and applications using Python with clean, efficient code.',
  },
  {
    icon: Brain,
    title: 'AI/NLP Assistance',
    description: 'Helping with beginner AI projects, basic NLP implementations, and image processing tasks.',
  },
  {
    icon: BookOpen,
    title: 'DSA Guidance',
    description: 'Providing guidance on Data Structures, Algorithms, and programming fundamentals.',
  },
  {
    icon: Users,
    title: 'Project Support',
    description: 'Supporting students with academic projects, code reviews, and technical mentorship.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-title">What I Offer</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            My <span className="gradient-text">Services</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card p-8 hover:border-primary/50 hover:-translate-y-2 transition-all duration-300 group text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <service.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
