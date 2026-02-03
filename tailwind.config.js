/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Outfit"', 'sans-serif'],
            },
            colors: {
                primary: {
                    50: '#F9F5EF',
                    100: '#F0E6D5',
                    200: '#DFC8A6',
                    300: '#CEAC7A',
                    400: '#C5A572', // Main Brand Color
                    500: '#B08D55',
                    600: '#8C6B3D',
                    700: '#664D29',
                    800: '#453218',
                    900: '#261B0B',
                },
                stone: {
                    850: '#1f1c19',
                }
            },
        },
    },
    plugins: [],
}
