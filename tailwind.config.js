/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			backdropBlur: {
				sm: "4px",
			},
			fontFamily: {
				orbitron: ['"Orbitron"', "sans-serif"],
				hud: ['"Rajdhani"', "sans-serif"],
				typewriter: ['"Special Elite"', '"Courier Prime"', "monospace"],
				mono: ['"Courier Prime"', "ui-monospace", "monospace"],
			},
		},
	},
	plugins: [],
};
