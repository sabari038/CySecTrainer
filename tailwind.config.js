/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-dark': 'var(--bg-dark)',
                'bg-panel': 'var(--bg-panel)',
                'bg-panel-hover': 'var(--bg-panel-hover)',
                'border-light': 'var(--border-light)',
                'text-primary': 'var(--text-primary)',
                'text-secondary': 'var(--text-secondary)',
                'text-muted': 'var(--text-muted)',
                'accent-cyan': 'var(--accent-cyan)',
                'accent-blue': 'var(--accent-blue)',
                'accent-purple': 'var(--accent-purple)',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            }
        },
    },
    plugins: [],
}
