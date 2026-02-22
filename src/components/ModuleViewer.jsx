import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { ShieldAlert, BookOpen } from 'lucide-react';

export default function ModuleViewer() {
    const { moduleId } = useParams();
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        // Fetch the markdown file from the public directory
        fetch(`/content/${moduleId}.md`)
            .then((res) => {
                if (!res.ok) throw new Error('Failed to load module');
                return res.text();
            })
            .then((text) => {
                setContent(text);
                setLoading(false);
                // Scroll to top when changing modules
                window.scrollTo(0, 0);
            })
            .catch((err) => {
                setContent(`# ⚠️ Module Offline\n\nThe requested database entry **${moduleId}** is physically corrupted or unlinked.\n\nPlease verify your clearance level.`);
                setLoading(false);
            });
    }, [moduleId]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-t-2 border-accent-cyan rounded-full animate-spin"></div>
                    <div className="absolute inset-2 border-r-2 border-accent-blue rounded-full animate-spin direction-reverse" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                    <div className="absolute inset-4 border-b-2 border-accent-purple rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
                </div>
                <div className="text-sm font-mono tracking-widest text-accent-cyan uppercase animate-pulse">Decrypting Payload...</div>
            </div>
        );
    }

    return (
        <article className="animate-in pb-24">

            {/* Module Header Area */}
            <div className="mb-10 pt-4 hidden md:flex items-center gap-2 text-text-muted text-xs font-mono uppercase tracking-widest">
                <BookOpen size={14} className="text-accent-cyan" />
                <span>Academy Archive</span>
                <span className="mx-2">/</span>
                <span className="text-text-primary">{moduleId.replace(/-/g, ' ')}</span>
            </div>

            <div className="glass-panel p-8 md:p-12 lg:p-16 relative overflow-visible">
                {/* Subtle glow behind the panel */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/5 rounded-full blur-[80px] pointer-events-none"></div>

                <div className="prose prose-invert prose-cyan max-w-none 
          prose-headings:font-display prose-headings:tracking-tight 
          prose-p:text-text-secondary prose-p:leading-loose 
          prose-li:text-text-secondary prose-li:leading-loose
          prose-strong:text-text-primary prose-strong:font-semibold
          prose-a:text-accent-cyan prose-a:no-underline hover:prose-a:text-accent-blue hover:prose-a:underline
        ">
                    <Markdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeRaw]}
                        components={{
                            h1: ({ node, ...props }) => <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-8 mt-2 text-gradient border-b border-border-light pb-8 tracking-tighter" {...props} />,
                            h2: ({ node, ...props }) => <div className="mt-16 mb-6 flex items-center gap-3"><span className="w-2 h-8 bg-accent-cyan rounded-full inline-block"></span><h2 className="text-3xl font-display font-bold text-text-primary m-0" {...props} /></div>,
                            h3: ({ node, ...props }) => <h3 className="text-xl font-display font-semibold mt-10 mb-4 text-text-primary" {...props} />,
                            blockquote: ({ node, ...props }) => (
                                <div className="relative my-8 group">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-cyan to-accent-blue rounded-l-md"></div>
                                    <blockquote className="bg-gradient-to-r from-accent-cyan/10 to-transparent p-6 rounded-r-xl italic text-text-primary border border-l-0 border-border-light/50" {...props} />
                                </div>
                            ),
                            a: ({ node, href, children, ...props }) => {
                                if (href && href.endsWith('.md')) {
                                    const targetId = href.replace('.md', '');
                                    return <Link to={`/module/${targetId}`} className="text-accent-cyan font-medium group relative inline-flex items-center gap-1 hover:text-white transition-colors" {...props}>
                                        {children}
                                        <span className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all text-accent-blue duration-300">→</span>
                                    </Link>;
                                }
                                return <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:text-white border-b border-accent-blue/30 hover:border-accent-cyan transition-all" {...props}>{children}</a>;
                            },
                            code: ({ node, inline, className, children, ...props }) => {
                                const match = /language-(\w+)/.exec(className || '');
                                return !inline ? (
                                    <div className="relative group my-8">
                                        <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl -z-10"></div>
                                        <div className="absolute -top-3 right-4 px-3 py-1 text-[10px] font-mono font-bold text-accent-cyan bg-bg-darker border border-border-light rounded-md uppercase tracking-wider shadow-lg">
                                            {match?.[1] || 'Terminal'}
                                        </div>
                                        <pre className="p-6 rounded-xl bg-[#08080a] border border-border-light/60 overflow-x-auto shadow-2xl text-[13px] font-mono text-text-primary leading-relaxed">
                                            <code className={className} {...props}>
                                                {children}
                                            </code>
                                        </pre>
                                    </div>
                                ) : (
                                    <code className="bg-accent-purple/10 text-accent-purple px-1.5 py-0.5 rounded-md font-mono text-xs border border-accent-purple/20" {...props}>
                                        {children}
                                    </code>
                                );
                            },
                            table: ({ node, ...props }) => (
                                <div className="overflow-x-auto my-10 rounded-xl border border-border-light bg-[#08080a] shadow-xl">
                                    <table className="w-full text-left border-collapse" {...props} />
                                </div>
                            ),
                            th: ({ node, ...props }) => <th className="bg-white/5 p-4 text-sm font-semibold text-white border-b border-border-light tracking-wide" {...props} />,
                            td: ({ node, ...props }) => <td className="p-4 text-sm text-text-secondary border-b border-border-light/30 bg-transparent transition-colors hover:bg-white/5" {...props} />,
                        }}
                    >
                        {content}
                    </Markdown>
                </div>
            </div>
        </article>
    );
}
