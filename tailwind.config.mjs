/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		fontFamily: {
			'garamond': ['Garamond', 'sans-serif'],
			'poppins' : ['Poppins', 'sans-serif']
		},
		extend: {
			backgroundImage: {
				'uno': "url('/inicio/main1.webp')",
				'dos': "url('/inicio/main2.webp')",
				'tres': "url('/inicio/main3.webp')",
				'cuatro': "url('/inicio/main4.webp')",
				'compania': "url('/compania/main.webp')",
				'sentados': "url('/compania/sentados.webp')",
				'chucho': "url('/espectaculos/chucho-main.webp')",
				'ndn': "url('/espectaculos/ndn-main.webp')",
				'cetntym': "url('/espectaculos/cetntym-main.webp')",
				'lqct': "url('/espectaculos/lqct-main.webp')",
				'csefnfc': "url('/espectaculos/csefnfc-main.webp')",
				'ymacp': "url('/espectaculos/ymacp-main.webp')",
				'mafalda': "url('/compania/mafalda.webp')",
				'sergio': "url('/compania/sergio.webp')",
				'maria': "url('/compania/mafe.webp')",	
				'mujeres': "url('/proyectos/mujeres/6.webp')",
				'bachillerato': "url('/proyectos/bachillerato/6.webp')",
				'escritura': "url('/proyectos/escritura/6.webp')",
				'rural': "url('/proyectos/rural/8.webp')",
				'nosotras': "url('/proyectos/nosotras/7.webp')",	
				'lectura': "url('/proyectos/lectura/9.webp')",
				'fadrines': "url('/proyectos/fadrines/2.webp')",
				'perros': "url('/proyectos/perros/4.webp')",
				'sombra': "url('/espectaculos/vpamqppcus/vpamqppcus1.webp')",						
			  },
			backgroundSize: {
				'cover': 'cover',
				'contain': 'contain',
			},
			backgroundPosition: {
				'center': 'center',
				'cover': 'cover center',
			}
		},
	},
	plugins: [],
}
