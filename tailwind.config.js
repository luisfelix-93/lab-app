/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Using 'class' strategy for manual dark mode toggling
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                page: '#0B1E39',       // --bg-page
                card: '#1C2A50',       // --bg-card
                input: '#122038',      // --bg-input
                primary: '#0078FF',    // --primary
                accent: '#8E44FF',     // --accent
                success: '#6EFFA3',    // --success
                border: {
                    subtle: 'rgba(170, 178, 191, 0.2)', // --border-subtle
                },
                text: {
                    primary: '#FAFAFA',  // --text-primary
                    secondary: '#AAB2BF' // --text-secondary
                }
            }
        },
    },
    plugins: [],
}
