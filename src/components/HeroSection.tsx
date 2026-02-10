import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import profileImage from '@/assets/profile.png';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-up">
            <p className="section-title mb-4">Welcome to my Portfolio</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm{' '}
              <span className="gradient-text">Aayush Kumar Singh</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-2xl">
              B.Tech CSE Student | Aspiring Software Developer | AI & Problem Solving Enthusiast
            </p>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Passionate about building intelligent solutions using Python, OpenCV, and AI tools while continuously improving my DSA skills.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 glow-box"
              >
                View Portfolio
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-primary/50 text-foreground rounded-lg font-semibold hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
              >
                <Github size={20} className="text-muted-foreground hover:text-primary" />
              </a>
              <a
                href="https://www.linkedin.com/in/aayushkumar-singh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
              >
                <Linkedin size={20} className="text-muted-foreground hover:text-primary" />
              </a>
              <a
                href="mailto:singhyuvraj6135@gmail.com"
                className="p-3 glass-card hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
              >
                <Mail size={20} className="text-muted-foreground hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-shrink-0 animate-float">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-cyan-400 rounded-full blur-2xl opacity-30" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30 glow-border">
                <img
                  src={profileImage}
                  alt="Aayush Kumar Singh"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 glass-card px-4 py-2 glow-box">
                <p className="text-sm font-semibold text-primary">Open to Work</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
