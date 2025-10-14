// basic API call
const api_key = 'fdfdff';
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
fetchRandomMeme();

// gif search elements 
const gifSearchUrl = `https://api.humorapi.com/gif/search?api-key=${api_key}`;

const gifSearchInput = document.getElementById('gifSearchInput');
const gifSearchBtn = document.getElementById('gifSearchBtn');
const gifResultsContainer = document.getElementById('gifResults');

function searchGifs() {
	const searchTerm = gifSearchInput.value.trim();

	if (!searchTerm) {
		gifResultsContainer.innerHTML = '<p>Please enter a search term.</p>';
		return
	}

	// Show loading message and disable button
	gifResultsContainer.innerHTML = '<p>Searching for GIFs...</p>';
	gifSearchBtn.disabled = true;

	// need to use encodeURIComponent for spaces input
	const url = `${gifSearchUrl}&keywords=${encodeURIComponent(searchTerm)}&number=1`; // numbers = 1 we can change it to 10 or 5. 

}