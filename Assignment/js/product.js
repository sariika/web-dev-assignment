import { MY_API_KEY } from './config.js';

fetch("https://books-api7.p.rapidapi.com/books/get/random/", {
	"method": "GET",
	"headers": {
		"x-rapidapi-host": "books-api7.p.rapidapi.com",
		"x-rapidapi-key": 90ce4790fbmshc2bf2a6b2e23f46p1532bfjsndf0f5349c906
	}
})
.then(response => response.json())
.then(response => {
    console.log(response);
    
    document.getElementByClass('pro').innerHTML = response.content;
    document.getElementByClass('author').innerHTML = '- ' + response.originator.name + ' -';
})
.catch(err => {
	console.log(err);
});
