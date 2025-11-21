import React from 'react';
import { ShieldAlert, Database, Search, GitBranch, Users, Lock, ArrowRight, BarChart3, Scale, Terminal, BrainCircuit } from 'lucide-react';
import Section from '../components/Section';
import BiasAnalyzer from '../components/BiasAnalyzer';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-20">
           <img src="https://picsum.photos/1920/1080" alt="Background" className="w-full h-full object-cover filter grayscale" />
           <div className="absolute inset-0 bg-slate-900 mix-blend-multiply"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-left z-10">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-indigo-500 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-indigo-400 mr-2"></span>
              Next-Gen SDLC Ethics
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
              Identify & Reduce <br />
              <span className="gradient-text">Bias with AI</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
              Software shapes our world. Ensure your algorithms are fair, inclusive, and ethical using advanced AI techniques throughout the development lifecycle.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#demo" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-all shadow-lg shadow-indigo-500/30">
                Try Bias Detector
              </a>
              <a href="#intro" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg border border-slate-700 transition-all">
                Learn More
              </a>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-12 md:mt-0 relative z-10 flex justify-center">
            <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 p-1 rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://picsum.photos/600/400" 
                  alt="AI Analysis Dashboard" 
                  className="rounded-xl"
                />
            </div>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <Section id="intro" title="Why Bias in SDLC Matters" subtitle="Bias isn't just a social issue; it's a technical debt that leads to product failure.">
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {[
            { title: "Brand Reputation", desc: "Biased algorithms can lead to PR disasters and loss of user trust.", icon: <ShieldAlert className="h-8 w-8 text-red-500" /> },
            { title: "Legal Compliance", desc: "New regulations (EU AI Act) mandate fairness and explainability.", icon: <Scale className="h-8 w-8 text-blue-500" /> },
            { title: "Market Reach", desc: "Inclusive software serves a broader, more diverse user base effectively.", icon: <Users className="h-8 w-8 text-green-500" /> },
          ].map((item, idx) => (
            <div key={idx} className="p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="mb-4 bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Types of Bias */}
      <Section id="types" title="Types of Bias in Software" subtitle="Understanding the enemy is the first step to defeating it." dark>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Historical Bias", desc: "Data reflects past prejudices rather than current reality.", icon: Database  },
            { title: "Representation Bias", desc: "Training data underrepresents certain groups.", icon: BarChart3  },
            { title: "Measurement Bias", desc: "Features chosen for the model are flawed proxies.", icon: Terminal  },
            { title: "Aggregation Bias", desc: "One-size-fits-all models fail specific subgroups.", icon: Users  },
          ].map((type, idx) => (
            <div key={idx} className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-indigo-500 transition-colors group">
              <div className="text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                <type.icon size={32} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{type.title}</h3>
              <p className="text-slate-400 text-sm">{type.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Interactive Demo */}
      <Section id="demo" title="Live AI Bias Detection" subtitle="See how Gemini identifies potentially biased language in real-time.">
        <div className="max-w-5xl mx-auto">
          <BiasAnalyzer />
        </div>
      </Section>

      {/* Techniques & Algorithms */}
      <Section id="techniques" title="AI Techniques & Algorithms" subtitle="How we fight back using technology.">
         <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2 space-y-8">
              <h3 className="text-2xl font-bold text-slate-800">Mitigation Strategies</h3>
              <div className="space-y-6">
                {[
                  { stage: "Pre-processing", method: "Reweighing", desc: "Assigning different weights to training examples to balance the dataset representation before training begins." },
                  { stage: "In-processing", method: "Adversarial Debiasing", desc: "Using two models: one predicts the outcome, the other tries to guess the protected attribute. The first model learns to hide the attribute." },
                  { stage: "Post-processing", method: "Equalized Odds", desc: "Adjusting the model's output thresholds to ensure equal false positive and true positive rates across groups." },
                ].map((tech, idx) => (
                  <div key={idx} className="flex">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm">
                        {idx + 1}
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-slate-900">{tech.stage}: {tech.method}</h4>
                      <p className="text-slate-600 mt-1">{tech.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Key Algorithms</h3>
                <div className="grid gap-4">
                   <div className="p-4 bg-white rounded-lg shadow-sm flex items-center gap-4">
                      <div className="bg-purple-100 p-2 rounded"><GitBranch className="text-purple-600" /></div>
                      <div>
                        <h5 className="font-bold">LIME & SHAP</h5>
                        <p className="text-sm text-slate-500">Explainable AI (XAI) to visualize decision paths.</p>
                      </div>
                   </div>
                   <div className="p-4 bg-white rounded-lg shadow-sm flex items-center gap-4">
                      <div className="bg-blue-100 p-2 rounded"><Lock className="text-blue-600" /></div>
                      <div>
                        <h5 className="font-bold">Differential Privacy</h5>
                        <p className="text-sm text-slate-500">Adding noise to protect individual data points.</p>
                      </div>
                   </div>
                   <div className="p-4 bg-white rounded-lg shadow-sm flex items-center gap-4">
                      <div className="bg-orange-100 p-2 rounded"><Search className="text-orange-600" /></div>
                      <div>
                        <h5 className="font-bold">Fairness Indicators</h5>
                        <p className="text-sm text-slate-500">TensorFlow tool for slicing metrics by group.</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
         </div>
      </Section>

      {/* Case Studies */}
      <Section id="cases" title="Real World Case Studies" subtitle="Learning from history to build a better future." dark>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-800 rounded-xl overflow-hidden">
            <img src="https://picsum.photos/800/400" alt="Hiring AI" className="w-full h-48 object-cover opacity-80" />
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">Automated Hiring Systems</h3>
              <p className="text-slate-300 mb-4">
                A major tech company scrapped an AI recruiting tool that showed bias against women. The model penalized resumes containing the word "women's" (e.g., "women's chess club").
              </p>
              <div className="flex items-center text-indigo-400 text-sm font-medium">
                <ArrowRight className="h-4 w-4 mr-1" /> Solution: Diverse dataset curation & blind screening.
              </div>
            </div>
          </div>
          <div className="bg-slate-800 rounded-xl overflow-hidden">
            <img src="https://picsum.photos/800/401" alt="Medical AI" className="w-full h-48 object-cover opacity-80" />
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">Healthcare Risk Algorithms</h3>
              <p className="text-slate-300 mb-4">
                An algorithm used to manage care for millions exhibited racial bias, assigning lower risk scores to Black patients who were equally as sick as White patients.
              </p>
              <div className="flex items-center text-indigo-400 text-sm font-medium">
                <ArrowRight className="h-4 w-4 mr-1" /> Solution: Using health metrics instead of cost as a proxy.
              </div>
            </div>
          </div>
        </div>
      </Section>

       {/* Conclusion */}
       <div className="bg-indigo-900 py-16 px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">The Future is Fair</h2>
          <p className="text-indigo-200 max-w-2xl mx-auto mb-8">
            Integrating AI for bias detection in the SDLC is not just a technical enhancement; it is a moral imperative. By combining human oversight with powerful AI tools, we can build software that serves everyone equitably.
          </p>
          <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition-colors">
            Start Building Fairer Tech
          </button>
       </div>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center text-white mb-4">
              <BrainCircuit className="h-6 w-6 mr-2" />
              <span className="font-bold text-lg">FairFlow</span>
            </div>
            <p className="text-sm">Advancing ethics in software engineering through artificial intelligence.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-indigo-400">Google PAIR Guidebook</a></li>
              <li><a href="#" className="hover:text-indigo-400">IBM AI Fairness 360</a></li>
              <li><a href="#" className="hover:text-indigo-400">Microsoft Fairlearn</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Settings</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-900 text-center text-xs">
          © {new Date().getFullYear()} FairFlow Demo. Built with React & Gemini.
        </div>
      </footer>
    </div>
  );
};

export default Home;