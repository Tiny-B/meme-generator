// basic API call
const api_key = 'ff1ea94a31db4f5c851a50a7acd8c4c8';
const api_url = `https://api.humorapi.com/memes/random?api-key=${API_KEY}`;

//
const getMemebtn = document.getElementsByClassName('memeBtn');
const memeImage = document.getElementsByClassName('');
const memeDescription = document.getElementsByClassName('');

// random meme function
function name() {
	memeDescription.textContent = 'Loading Meme...';

	fetch(api_url).then(response => {
		if (!response.ok) {
			throw new console.error(`Https error ${response.status}`);
		}
		// returns json
		return response.json();
	});
}
