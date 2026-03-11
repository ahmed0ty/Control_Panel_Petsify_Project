/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#A86E78",
                secondary: "#758F72",
                accent: "#E59485",
                background: "#F9F9F9",
            },
        },
    },
    plugins: [],
}
