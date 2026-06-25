const apiKey =
"352035864726d577b12744e2a5f8dc7a";

const imageUrl =
"https://image.tmdb.org/t/p/w500";

const favorites = [];

async function loadMovies(url,id){

    const response = await fetch(url);

    const data = await response.json();

    displayMovies(data.results,id);
}

function displayMovies(movies,id){

    const container =
    document.getElementById(id);

    container.innerHTML = "";

    movies.forEach(movie => {

        container.innerHTML += `

        <div class="movie-card"
        onclick="openMovie(${movie.id})">

            <button class="favorite-btn"

onclick="addFavorite(event,
'${movie.title}',
'${imageUrl + movie.poster_path}')">

                ❤️

            </button>

            <img src="${imageUrl + movie.poster_path}">

            <div class="movie-info">

                <h3>${movie.title}</h3>

                <p>⭐ ${movie.vote_average}</p>

            </div>

        </div>

        `;
    });
}

function openMovie(id){

    window.location =
    `movie.html?id=${id}`;
}

function addFavorite(event,title,image){

    event.stopPropagation();

    const alreadyExists =
    favorites.some(movie =>
    movie.title === title);

    if(!alreadyExists){

        favorites.push({title,image});

        renderFavorites();
    }
}

function renderFavorites(){

    const favoriteList =
    document.getElementById("favoriteList");

    favoriteList.innerHTML = "";

    favorites.forEach((movie,index) => {

        favoriteList.innerHTML += `

        <div class="favorite-item">

            <img src="${movie.image}">

            <div>

                <p>${movie.title}</p>

                <button
onclick="removeFavorite(${index})">

                    Remove

                </button>

            </div>

        </div>

        `;
    });
}

function removeFavorite(index){

    favorites.splice(index,1);

    renderFavorites();
}

function toggleFavorites(){

    document
    .getElementById("favoritesPopup")
    .classList.toggle("active");
}

loadMovies(
`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`,
"movies"
);

loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=28`,
"action"
);

loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=35`,
"comedy"
);

loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=27`,
"horror"
);

const search =
document.getElementById("search");

search.addEventListener("keyup",
async ()=>{

    const value = search.value;

    const response = await fetch(

`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${value}`

    );

    const data = await response.json();

    displayMovies(data.results,"movies");

});