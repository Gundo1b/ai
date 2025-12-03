import { ArrowRight, MessageSquare, Code2, Image, Zap } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-cyan-500/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-violet-500/20 rounded-full blur-[100px] animate-pulse-slow [animation-delay:2s]"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px] animate-pulse-slow [animation-delay:4s]"></div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-slate-900/40 border-b border-cyan-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Integen AI Logo" className="w-12 h-12 object-contain" />
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Integen AI
              </span>
            </div>
            <button className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <div className="relative z-10 container mx-auto px-6 pt-24 pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-8 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-cyan-300 text-sm font-medium">Early Access Now Available</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in-up [animation-delay:200ms]">
              <span className="bg-gradient-to-r from-white via-cyan-100 to-blue-100 bg-clip-text text-transparent">
                One Platform,
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Endless Creative Intelligence
              </span>
            </h1>

            <p className="text-lg text-slate-300 mb-10 leading-relaxed animate-fade-in-up [animation-delay:400ms]">
              Unite <span className="animate-shimmer bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent bg-[length:200%_auto] font-semibold">chat, code, image, video, and voice generation</span> in one seamless workspace.
              Replace multiple subscriptions with one intelligent platform.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4 mb-10 animate-fade-in-up [animation-delay:600ms]">
              <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center">
                Start Creating Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 w-full sm:w-auto">
                Watch Demo
              </button>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-slate-400 animate-fade-in-up [animation-delay:800ms]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                <span>Instant access</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 mt-12 md:mt-0">
            <div className="group p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border border-cyan-500/20 rounded-2xl hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all duration-300 transform hover:scale-105 animate-float">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Chat Intelligence</h3>
                  <p className="text-sm text-slate-400">Natural dialogue & idea generation</p>
                </div>
              </div>
            </div>

            <div className="group p-6 bg-gradient-to-br from-blue-500/10 to-violet-500/10 backdrop-blur-sm border border-blue-500/20 rounded-2xl hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300 transform hover:scale-105 animate-float-delayed">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded-lg">
                  <Code2 className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Code Intelligence</h3>
                  <p className="text-sm text-slate-400">Intelligent code assistance</p>
                </div>
              </div>
            </div>

            <div className="group p-6 bg-gradient-to-br from-violet-500/10 to-purple-500/10 backdrop-blur-sm border border-violet-500/20 rounded-2xl hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300 transform hover:scale-105 animate-float">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-lg">
                  <Image className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Image Generation</h3>
                  <p className="text-sm text-slate-400">Visual creation & refinement</p>
                </div>
              </div>
            </div>

            <div className="group p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 rounded-2xl hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-300 transform hover:scale-105 animate-float-delayed">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
                  <Zap className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">And More</h3>
                  <p className="text-sm text-slate-400">Video, audio & multimodal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </div>
  );
}
