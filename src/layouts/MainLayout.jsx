import { Link, Outlet, useLocation } from 'react-router-dom';
import { Shield, BookOpen, Terminal, Code, Award, Target, Server, Network, ShieldCheck, Key, Laptop, Cpu, GraduationCap, Briefcase, Menu, X } from 'lucide-react';
import { useState } from 'react';

const SidebarItem = ({ icon: Icon, label, to, active }) => (
    <Link
        to={to}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${active
                ? 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20'
                : 'text-text-secondary hover:bg-bg-panel-hover hover:text-text-primary border border-transparent'
            }`}
    >
        <Icon size={18} strokeWidth={active ? 2.5 : 2} />
        <span className={`text-sm ${active ? 'font-semibold' : 'font-medium'}`}>{label}</span>
    </Link>
);

export default function MainLayout() {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    const SidebarContent = () => (
        <>
            <div className="p-6 top-0 sticky bg-bg-dark/80 backdrop-blur-md z-20 border-b border-border-light/50">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.4)] group-hover:shadow-[0_0_30px_rgba(0,242,254,0.6)] transition-all">
                        <Shield className="text-black" size={20} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 className="text-xl font-display font-extrabold leading-none tracking-tight text-white">CySec</h1>
                        <span className="text-[10px] text-accent-cyan font-mono tracking-[0.2em] font-bold">ACADEMY</span>
                    </div>
                </Link>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">

                <div className="px-2 pb-2 text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.1em]">Core Path</div>
                <SidebarItem icon={BookOpen} label="00. Academy Hub" to="/" active={isActive('/')} />
                <SidebarItem icon={BookOpen} label="01. Course Roadmap" to="/module/01-roadmap" active={isActive('/module/01-roadmap')} />
                <SidebarItem icon={ShieldCheck} label="02. Foundations" to="/module/02-foundations" active={isActive('/module/02-foundations')} />
                <SidebarItem icon={Network} label="03. Networking" to="/module/03-networking" active={isActive('/module/03-networking')} />
                <SidebarItem icon={Laptop} label="04. Operating Systems" to="/module/04-operating-systems" active={isActive('/module/04-operating-systems')} />
                <SidebarItem icon={Target} label="05. Red Team" to="/module/05-red-team" active={isActive('/module/05-red-team')} />
                <SidebarItem icon={Server} label="06. Blue Team" to="/module/06-blue-team" active={isActive('/module/06-blue-team')} />
                <SidebarItem icon={Code} label="07. Web Security" to="/module/07-web-security" active={isActive('/module/07-web-security')} />

                <div className="px-2 pb-2 pt-6 text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.1em]">Specializations</div>
                <SidebarItem icon={Award} label="08. CTF Training" to="/module/08-ctf-system" active={isActive('/module/08-ctf-system')} />
                <SidebarItem icon={Key} label="09. Bug Bounty" to="/module/09-bug-bounty" active={isActive('/module/09-bug-bounty')} />
                <SidebarItem icon={Cpu} label="10. Lab Setup" to="/module/10-lab-setup" active={isActive('/module/10-lab-setup')} />
                <SidebarItem icon={Shield} label="11. Advanced Topics" to="/module/11-advanced-topics" active={isActive('/module/11-advanced-topics')} />

                <div className="px-2 pb-2 pt-6 text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.1em]">Career Resources</div>
                <SidebarItem icon={GraduationCap} label="12. Certifications" to="/module/12-certifications" active={isActive('/module/12-certifications')} />
                <SidebarItem icon={Code} label="13. Tool Mastery" to="/module/13-tool-mastery" active={isActive('/module/13-tool-mastery')} />
                <SidebarItem icon={BookOpen} label="14. Study Schedule" to="/module/14-study-schedule-resources" active={isActive('/module/14-study-schedule-resources')} />
                <SidebarItem icon={Briefcase} label="15. Portfolio Projects" to="/module/15-portfolio-projects" active={isActive('/module/15-portfolio-projects')} />
            </nav>
        </>
    );

    return (
        <div className="flex bg-bg-dark min-h-screen text-text-primary overflow-hidden w-full relative">

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full h-16 bg-bg-dark/80 backdrop-blur-lg border-b border-border-light z-30 flex items-center justify-between px-6">
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center">
                        <Shield className="text-black" size={16} />
                    </div>
                    <span className="font-display font-extrabold text-lg">CySec</span>
                </Link>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-text-secondary">
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Sidebar */}
            {mobileMenuOpen && (
                <div className="md:hidden fixed inset-0 z-20 pt-16 bg-bg-dark/95 backdrop-blur-xl border-r border-border-light w-4/5 h-full overflow-y-auto">
                    <SidebarContent />
                </div>
            )}

            {/* Desktop Sidebar */}
            <aside className="w-[280px] glass-panel rounded-none border-y-0 border-l-0 flex-col fixed h-full z-10 hidden md:flex">
                <SidebarContent />
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 md:ml-[280px] relative min-h-screen pt-16 md:pt-0">
                <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-[0.03] hidden lg:block">
                    <svg width="600" height="600" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <path fill="url(#grad)" d="M41.7,-58.5C53.7,-47.1,62.8,-32.7,69.5,-16.1C76.2,0.5,80.5,19.2,73.4,32.7C66.3,46.2,47.8,54.5,29.9,62.2C12.1,69.9,-5.1,76.9,-22.4,74.5C-39.7,72,-57.1,60.1,-68.1,43.4C-79.1,26.7,-83.8,5.1,-77.8,-13.4C-71.9,-31.9,-55.4,-47.4,-40.1,-58.1C-24.8,-68.8,-10.8,-74.6,3.6,-79.1C18,-83.5,36,-86.6,41.7,-58.5Z" transform="translate(100 100) scale(1.2)" />
                        <defs>
                            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#00f2fe', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#4facfe', stopOpacity: 1 }} />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <div className="p-6 md:p-12 lg:p-16 max-w-[1000px] mx-auto relative z-10 w-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
