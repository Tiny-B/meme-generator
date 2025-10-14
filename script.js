// basic API call
const api_key = '55f861b8b9964585bd324a09b10e91ca';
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
// checking test input -b
getMemebtn.addEventListener('click', fetchRandomMeme);

fetchRandomMeme();