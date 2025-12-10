import { Link } from 'react-router-dom';
import { Database } from 'lucide-react';
import { Container, Section } from '../ui';
import { WHAT_IS_LIVE_MARKETING, MISSION_VISION_VALUES } from '../../data/siteData';

const Manifesto = () => {
  return (
    <Section background="black" paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          {/* Text Content */}
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-8">
              O QUE É <br />
              <span className="text-yellow-400">LIVE MARKETING?</span>
            </h2>

            <p className="text-gray-400 text-lg max-w-md leading-relaxed mb-10">
              {WHAT_IS_LIVE_MARKETING}
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-yellow-400 mt-2 shrink-0" />
                <p className="text-gray-300">
                  <strong className="text-white">Missão:</strong> {MISSION_VISION_VALUES.mission}
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-yellow-400 mt-2 shrink-0" />
                <p className="text-gray-300">
                  <strong className="text-white">Visão:</strong> {MISSION_VISION_VALUES.vision}
                </p>
              </div>
            </div>

            <Link
              to="/sobre"
              className="inline-flex items-center gap-2 text-yellow-400 font-bold uppercase tracking-widest border-b border-yellow-400 pb-1 hover:text-white hover:border-white transition-colors"
            >
              Conheça nossa história
            </Link>
          </div>

          {/* Visual Element */}
          <div className="relative h-[400px] md:h-[500px] w-full bg-gray-900 border border-white/10 p-8 flex flex-col justify-between group overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full blur-[150px] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />

            {/* Header */}
            <div className="flex justify-between items-start z-10">
              <Database size={32} className="text-yellow-400" />
              <span className="text-xs font-mono text-gray-500">
                LIVE_MARKETING_2024
              </span>
            </div>

            {/* Values Display */}
            <div className="z-10 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                Nossos Valores
              </span>
              <div className="flex flex-wrap gap-3">
                {MISSION_VISION_VALUES.values.map((value, index) => (
                  <span
                    key={value}
                    className="px-4 py-2 bg-white/5 border border-white/20 text-white font-bold uppercase tracking-wider text-sm hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all cursor-default"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>

            {/* Grid Pattern Overlay */}
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px',
              }}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Manifesto;
