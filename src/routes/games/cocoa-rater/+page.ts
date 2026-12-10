// The app reads localStorage and talks to Supabase from the browser, so it only runs client-side.
export const ssr = false;

export function load() {
	return {
		title: 'ChocoCritique: rate your hot chocolates',
		description:
			'ChocoCritique is a free hot chocolate rater: score the cocoa, sweetness and texture of hot chocolates and pains au chocolat, and keep track of venues. Built by Alysha Reinard.'
	};
}
