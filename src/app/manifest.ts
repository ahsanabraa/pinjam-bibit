import type { MetadataRoute } from 'next'

const manifest = (): MetadataRoute.Manifest => {
	return {
		name: 'Pinjam Bibit',
		short_name: 'Pinjam Bibit',
		start_url: '/',
		id: 'pinjam-bibit',
		theme_color: '#0066FF',
		background_color: '#FAFAFA',
		display: 'standalone',
		scope: '/',
		categories: ['finance', 'productivity'],
		description: 'Pinjam Bibit - Solusi finansial mudah dan cepat.',
		orientation: 'portrait',
		icons: [
			{
				src: '/icons/pinjam-bibit-192.jpeg',
				sizes: '192x192',
				type: 'image/jpeg',
				purpose: 'maskable'
			},
			{
				src: '/icons/pinjam-bibit-512.jpeg',
				sizes: '512x512',
				type: 'image/jpeg'
			}
		],
		screenshots: [
			{
				src: '/images/screenshoot1.png',
				sizes: '1992x1773',
				type: 'image/png'
			},
			{
				src: '/images/screenshoot2.png',
				sizes: '1992x1773',
				type: 'image/png'
			}
		],
		lang: 'id-ID'
	}
}

export default manifest
