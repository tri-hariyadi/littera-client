const config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dark-primary': '#0A0A0A',
        'dark-secondary': '#181818',
        'blue-primary': '#1E3A8A'
      },
      backgroundColor: {
        overlay: 'rgba(56,71,83,0.6)'
      },
      borderWidth: {
        1: '10px'
      }
    }
  }
};

export default config;
