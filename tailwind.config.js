module.exports = {
  mode: 'jit',
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
    colors: {
      midnight: {
        DEFAULT: '#0B1220',
        deep: '#111C30',
      },
      frosted: {
        DEFAULT: '#17263B',
        elevated: '#1C2D43',
      },
      glacier: {
        DEFAULT: '#9CCEFF',
      },
      aurora: {
        DEFAULT: '#72D9D0',
      },
      snow: {
        DEFAULT: '#F5F8FC',
        mist: '#AAB8CA',
        muted: '#7A8CA3',
      },
      ice: {
        DEFAULT: 'rgba(255, 255, 255, 0.1)',
      },
      primary: {
        DEFAULT: '#0B1220',
        light: '#F5F8FC',
      },
      blue: {
        DEFAULT: '#9CCEFF',
        light: '#72D9D0',
      },
      golden: {
        DEFAULT: '#9CCEFF',
        light: '#72D9D0',
      },
    },
		screens: {
      'm2xl': { min: '1500px' },

			'2xl': { max: '1500px' },
			// => @media (max-width: 1535px) { ... }

			xl: { max: '1200px' },
			// => @media (max-width: 1200px) { ... }

      '2lg': { max: '1024px' },
      // => @media (max-width: 1024px) { ... }

      'm2lg': { min: '1024px' },

			lg: { max: '900px' },
			// => @media (max-width: 1023px) { ... }

			md: { max: '768px' },
			// => @media (max-width: 767px) { ... }

			sm: { max: '600px' },
			// => @media (max-width: 639px) { ... }

			xs: { max: '450px' },
			// => @media (max-width: 450px) { ... }
		},
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
