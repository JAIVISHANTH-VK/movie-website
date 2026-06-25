const apiKey =
"352035864726d577b12744e2a5f8dc7a";

const imageUrl =
"https://image.tmdb.org/t/p/w500";

const params =
new URLSearchParams(window.location.search);

const movieId =
params.get("id");

async function getMovie(){

    const response = await fetch(

`https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&append_to_response=credits,videos,watch/providers`

    );

    const movie = await response.json();

    displayMovie(movie);
}

function displayMovie(movie){

    const cast =
    movie.credits.cast
    .slice(0,5)
    .map(actor => actor.name)
    .join(", ");

    let ott = "Not Available";

    if(movie["watch/providers"]
    .results.IN){

        const provider =
movie["watch/providers"]
.results.IN.flatrate;

        if(provider){

            ott =
provider.map(p=>p.provider_name)
.join(", ");
        }
    }

    document.getElementById("movieDetails")
    .innerHTML = `

    <div class="details">

        <img src="${imageUrl + movie.poster_path}">

        <div class="text">

            <h1>${movie.title}</h1>

            <p>⭐ ${movie.vote_average}</p>

            <p>${movie.overview}</p>

            <h3>Cast</h3>

            <p>${cast}</p>

            <h3>OTT Available</h3>

            <p>${ott}</p>

        </div>

    </div>
    `;
}

getMovie();