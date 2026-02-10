import { ExternalLink, Github } from 'lucide-react';
import projectImage from '@/assets/project-filtering.png';

const projects = [
  {
    title: 'Image as 2D Signal – Filtering Visualization',
    description: 'A project focused on understanding images as 2D signals and applying different spatial filtering techniques like Mean, Median, and Gaussian to enhance and smooth images, with visual comparison results.',
    technologies: ['Python', 'OpenCV', 'NumPy', 'Matplotlib'],
    role: 'Developed filtering logic, visualization, and analysis',
    image: projectImage,
    github: 'https://github.com/aayushkrsinghtech/Image_Visualization_project',
    live: '#',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-title">My Work</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card overflow-hidden hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>

                {/* Project Details */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <h3 className="font-display font-bold text-2xl mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <p className="text-sm text-primary mb-6">
                    <span className="text-muted-foreground">Role:</span> {project.role}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-medium text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-border hover:border-primary/50 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Github size={16} />
                      View Code
                    </a>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            More projects coming soon as I continue to learn and build!
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
