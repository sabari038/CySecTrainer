import { Link } from 'react-router-dom';
import { Shield, Target, Server, Network, Terminal, BookOpen, Key } from 'lucide-react';

export default function Home() {
    return (
        <div className="animate-in pb-20">

            {/* Hero Section */}
            <div className="relative pt-10 pb-20 md:pt-20 md:pb-32 flex flex-col items-center text-center">
                {/* Glow effect behind hero */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent-blue/20 blur-[120px] rounded-[100%] pointer-events-none mix-blend-screen opacity-50"></div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full border border-border-light bg-black/50 backdrop-blur-md">
                    <span className="flex h-2 w-2 rounded-full bg-accent-cyan animate-pulse"></span>
                    <span className="text-xs font-mono font-medium text-text-secondary uppercase tracking-widest">System Online</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter mb-6 leading-tight">
                    Master the <br />
                    <span className="text-gradient">Unknown.</span>
                </h1>

                <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed mb-10 font-light">
                    An elite, zero-gap self-study ecosystem designed to transform beginners into advanced cybersecurity engineers.
                </p>

                <div className="flex flex-wrap gap-4 justify-center">
                    <Link to="/module/01-roadmap" className="btn-primary text-accent-cyan flex items-center gap-2">
                        View Roadmap <Terminal size={16} />
                    </Link>
                    <Link to="/module/00-table-of-contents" className="px-6 py-2.5 rounded-full font-medium text-sm bg-bg-panel hover:bg-bg-panel-hover border border-border-light transition-all flex items-center gap-2 text-text-primary">
                        Explore Modules <BookOpen size={16} />
                    </Link>
                </div>
            </div>

            {/* Grid Features */}
            <h2 className="text-sm font-mono tracking-widest text-text-muted uppercase mb-8 ml-2">Core Operative Tracks</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-16 relative z-10">

                <Link to="/module/02-foundations" className="glass-panel p-8 group relative overflow-hidden h-64 flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-accent-cyan/10 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-accent-cyan/20 transition-all duration-700"></div>
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-black/50 border border-border-light flex items-center justify-center mb-6 group-hover:border-accent-cyan/50 transition-colors">
                            <Shield className="text-accent-cyan" size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-display font-semibold mb-2">Foundations</h3>
                        <p className="text-text-secondary leading-relaxed text-sm w-5/6">Core security concepts, physical security, cryptography, and network fundamentals.</p>
                    </div>
                    <div className="text-xs font-mono font-bold text-accent-cyan flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        INITIALIZE SEQUENCE <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                </Link>

                <Link to="/module/05-red-team" className="glass-panel p-8 group relative overflow-hidden h-64 flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/10 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-rose-500/20 transition-all duration-700"></div>
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-black/50 border border-border-light flex items-center justify-center mb-6 group-hover:border-rose-500/50 transition-colors">
                            <Target className="text-rose-400" size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-display font-semibold mb-2">Red Team Ops</h3>
                        <p className="text-text-secondary leading-relaxed text-sm w-5/6">Offensive methodology, Active Directory exploitation, privilege escalation, and C2 evasion.</p>
                    </div>
                    <div className="text-xs font-mono font-bold text-rose-400 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        ENGAGE TARGET <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                </Link>

                <Link to="/module/06-blue-team" className="glass-panel p-8 group relative overflow-hidden h-64 flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-accent-blue/10 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-accent-blue/20 transition-all duration-700"></div>
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-black/50 border border-border-light flex items-center justify-center mb-6 group-hover:border-accent-blue/50 transition-colors">
                            <Server className="text-accent-blue" size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-display font-semibold mb-2">Blue Team Defenses</h3>
                        <p className="text-text-secondary leading-relaxed text-sm w-5/6">SOC operations, Sysmon hunting, memory forensics, and incident response automation.</p>
                    </div>
                    <div className="text-xs font-mono font-bold text-accent-blue flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        DEPLOY COUNTERMEASURES <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                </Link>

                <Link to="/module/07-web-security" className="glass-panel p-8 group relative overflow-hidden h-64 flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-accent-purple/10 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-accent-purple/20 transition-all duration-700"></div>
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-black/50 border border-border-light flex items-center justify-center mb-6 group-hover:border-accent-purple/50 transition-colors">
                            <Network className="text-accent-purple" size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-display font-semibold mb-2">Web Application Security</h3>
                        <p className="text-text-secondary leading-relaxed text-sm w-5/6">OWASP Top 10, GraphQL API attacks, SSRF pivots to cloud, and Server-Side Template Injections.</p>
                    </div>
                    <div className="text-xs font-mono font-bold text-accent-purple flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        INSPECT PAYLOAD <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                </Link>
            </div>

            {/* Advanced Stats/Info Grid */}
            <h2 className="text-sm font-mono tracking-widest text-text-muted uppercase mb-8 ml-2">Specializations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link to="/module/09-bug-bounty" className="glass-panel p-6 flex items-center gap-4 hover:bg-black/40">
                    <div className="p-3 bg-bg-panel rounded-lg border border-border-light"><Key className="text-accent-green" size={20} /></div>
                    <div>
                        <h4 className="font-semibold text-text-primary">Bug Bounty</h4>
                        <p className="text-xs text-text-secondary mt-1">Recon & Payloads</p>
                    </div>
                </Link>
                <Link to="/module/11-advanced-topics" className="glass-panel p-6 flex items-center gap-4 hover:bg-black/40">
                    <div className="p-3 bg-bg-panel rounded-lg border border-border-light"><Terminal className="text-accent-cyan" size={20} /></div>
                    <div>
                        <h4 className="font-semibold text-text-primary">Cloud & DevSecOps</h4>
                        <p className="text-xs text-text-secondary mt-1">Containers & CI/CD</p>
                    </div>
                </Link>
                <Link to="/module/10-lab-setup" className="glass-panel p-6 flex items-center gap-4 hover:bg-black/40">
                    <div className="p-3 bg-bg-panel rounded-lg border border-border-light"><Server className="text-accent-blue" size={20} /></div>
                    <div>
                        <h4 className="font-semibold text-text-primary">Lab Architecture</h4>
                        <p className="text-xs text-text-secondary mt-1">AD & SOC Deployment</p>
                    </div>
                </Link>
            </div>

        </div>
    );
}
