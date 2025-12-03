import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Code2, Image, Video, Mic, ArrowRight } from 'lucide-react';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

const features: Feature[] = [
  {
    icon: MessageSquare,
    title: 'Chat Intelligence',
    description: 'Natural dialogue, idea generation, and tutoring powered by leading AI models.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Code2,
    title: 'Code Intelligence (SLI)',
    description: 'Code creation, refactoring, and design with intelligent assistance.',
    gradient: 'from-blue-500 to-violet-500',
  },
  {
    icon: Image,
    title: 'Image & Design Tools',
    description: 'Visual generation and iterative refinement for stunning results.',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    icon: Video,
    title: 'Video Generation',
    description: 'Motion design and storytelling automation coming in v2.0.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Mic,
    title: 'Voice & Audio',
    description: 'Speech synthesis and recognition for your projects in v2.0.',
    gradient: 'from-pink-500 to-cyan-500',
  },
  {
    icon: Code2,
    title: 'Workflow Automation',
    description: 'Chain multiple AI models together to automate complex tasks.',
    gradient: 'from-blue-500 to-violet-500',
  }
];

const FeatureCard = ({ feature }: { feature: Feature }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = feature.icon;

  const cardVariants = {
    front: { rotateY: 0 },
    back: { rotateY: 180 },
  };

  return (
    <motion.div
      className="relative w-full h-64"
      onHoverStart={() => setIsFlipped(true)}
      onHoverEnd={() => setIsFlipped(false)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="absolute w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        initial="front"
        animate={isFlipped ? 'back' : 'front'}
        variants={cardVariants}
        transition={{ duration: 0.6 }}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl flex flex-col items-start justify-between" style={{ backfaceVisibility: 'hidden' }}>
          <div>
            <div className={`inline-flex p-3 bg-gradient-to-r ${feature.gradient} rounded-xl mb-4 shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed">{feature.description}</p>
          </div>
          <div className="text-sm text-cyan-400 font-medium">Hover to learn more</div>
        </div>

        {/* Back of the card */}
        <div className="absolute w-full h-full p-8 bg-slate-800 border border-cyan-500/50 rounded-2xl flex flex-col items-center justify-center text-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <h4 className="text-2xl font-bold text-white mb-4">Explore {feature.title}</h4>
          <p className="text-slate-300 mb-6">Dive deeper into the capabilities of our AI-powered {feature.title.toLowerCase()}.</p>
          <button className="group px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2">
            Learn More
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};


export default function Features() {
  return (
    <motion.section
      className="relative py-24 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Everything You Need in One Place
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Unlock the power of AI with intuitive natural language commands: /chat, /code, /image, /video, and /audio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 border border-cyan-500/20 rounded-2xl text-center">
        <motion.p
          className="text-lg text-slate-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className="font-semibold text-cyan-400">Adaptive Interface:</span> Consistent tone, style, and experience across all modes
        </motion.p>
        </div>
      </div>
    </motion.section>
  );
}