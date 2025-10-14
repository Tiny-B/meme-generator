const api_key = '4ee9d9c7c52d466b9874bc63793f8272';
const api_url = `https://api.humorapi.com/memes/random?api-key=${api_key}`;

//
const getMemebtn = document.getElementById('memeBtn');
const memeImage = document.getElementById('memeImage');
const memeDescription = document.getElementById('memeDescription');

// random meme function
function fetchRandomMeme() {
	memeDescription.textContent = 'Loading Meme...';
	getMemebtn.disabled = true;

	fetch(api_url)
		.then(response => {
			if (!response.ok) {
				throw new Error(`Https error ${response.status}`);
			}

			console.log('response:', response);
			// returns json
			return response.json();
		})
		// handle json data
		.then(data => {
			memeImage.src = data.url;
			memeImage.alt = data.description || 'A random mem';
			memeImage.style.display = 'block'; // shows the img

			memeDescription.textContent =
				data.description || 'No Description Available';
		})
		.catch(error => {
			error(`Error Fetching Meme #{error.}`);
			memeDescription.textContent = 'Failed To load meme: ';
			memeImage.style.display = 'none';
		})
		.finally(() => {
			getMemebtn.disabled = false;
		});
}
getMemebtn.addEventListener('click', fetchRandomMeme);
//fetchRandomMeme();

// gif search elements
const gifSearchUrl = `https://api.humorapi.com/gif/search?`;

const gifSearchInput = document.getElementById('gifSearchInput');
const gifSearchBtn = document.getElementById('gifSearchBtn');
const gifResultsContainer = document.getElementById('gifResults');

function searchGifs() {
	const searchTerm = gifSearchInput.value.trim();

	if (!searchTerm) {
		gifResultsContainer.innerHTML = '<p>Please enter a search term.</p>';
		return;
	}

	gifResultsContainer.innerHTML = '<p>Searching for GIFs...</p>';
	gifSearchBtn.disabled = true;

	const url = `${gifSearchUrl}query=${encodeURIComponent(
		searchTerm
	)}&number=1&api-key=${api_key}`;
	console.log('Final URL being sent:', url);

	fetch(url)
		.then(response => {
			if (!response.ok) {
				if (response.status === 401) {
					throw new Error(`Authentication error (401). Check your 'api_key'.`);
				}
				throw new Error(`HTTP error! Status: ${response.status}`);
			}
			return response.json();
		})
		.then(data => {
			console.log('GIF search response:', data);
			gifResultsContainer.innerHTML = '';

			const gifs = data.images || [];

			if (gifs.length > 0) {
				gifs.forEach(gif => {
					const img = document.createElement('img');
					img.src = gif.url;
					img.alt = gif.description || 'Humor GIF';
					img.classList.add('gif-result-item');
					gifResultsContainer.appendChild(img);
				});
			} else {
				gifResultsContainer.innerHTML =
					'<p>No GIFs found for that term. Try another word!</p>';
			}
		})
		.catch(error => {
			console.error('Error fetching GIFs:', error);
			gifResultsContainer.innerHTML = `<p>Error fetching GIFs: ${error.message}. Please try again.</p>`;
		})
		.finally(() => {
			gifSearchBtn.disabled = false;
		});
}

gifSearchBtn.addEventListener('click', searchGifs);

gifSearchInput.addEventListener('keypress', event => {
	if (event.key === 'Enter') {
		event.preventDefault();
		gifSearchBtn.click();
	}
});


// dad jokes basic url

const jokeApi = 'https://official-joke-api.appspot.com/random_joke';

const setup = document.getElementById('setup');
const punchline = document.getElementById('punchlineText');
const getJokeBtn = document.getElementById('getJokeBtn');
const punchBtn = document.getElementById('punchline');
const reveal = document.getElementById('punchlineReveal');
const punchText = document.getElementById('punchlineText');

function fetchJoke() {
	reveal.style.display = 'block';
	punchText.style.display = 'none'

	setup.textContent = 'Loading...';
	punchline.textContent = '';
	getJokeBtn.disabled = true;

	fetch(jokeApi)
		.then(response => {
			if (!response.ok) {

				throw new Error('HTTP error! Status: ' + response.status);
			}

			return response.json();
		})
		.then(jokeData => {

			setup.textContent = jokeData.setup;
			punchline.textContent = jokeData.punchline;
		})
		.catch(error => {

			console.error("Failed to fetch joke:", error);
			setup.textContent = 'Error: Failed to load joke.';
			punchline.textContent = 'Try again.';
		})
		.finally(() => {

			getJokeBtn.textContent = 'Get Another Joke';
			getJokeBtn.disabled = false;
		});
}

punchBtn.onclick = function () {
	reveal.style.display = 'none';
	punchText.style.display = 'block'
}

getJokeBtn.addEventListener('click', fetchJoke);
fetchJoke()


