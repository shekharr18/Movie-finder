const apiKey = "fb8f0735";

const input = document.getElementById("movieInput");
const result = document.getElementById("movieResult");
const overlay = document.getElementById("loadingOverlay");

// Search on Enter
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});

async function searchMovie() {
    const movieName = input.value.trim();

    if (movieName === "") {
        result.innerHTML = `
            <h2 style="color:white;text-align:center;">
                Please enter a movie name.
            </h2>
        `;
        return;
    }

    // Show loading overlay
    overlay.classList.add("active");

    // Fade out old result
    result.classList.remove("show");
    result.innerHTML = "";

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${apiKey}`
        );

        const data = await response.json();

        // Hide loading overlay
        overlay.classList.remove("active");

        if (data.Response === "False") {
            result.innerHTML = `
                <h2 style="color:#ff4b2b;text-align:center;">
                    Movie not found!
                </h2>
            `;

            setTimeout(() => {
                result.classList.add("show");
            }, 100);

            return;
        }

        const poster =
            data.Poster !== "N/A"
                ? data.Poster
                : "https://via.placeholder.com/300x450?text=No+Poster";

        result.innerHTML = `
            <img src="${poster}" alt="${data.Title}">

            <div class="movie-info">
                <h2>${data.Title}</h2>

                <p><strong>⭐ IMDb:</strong> ${data.imdbRating}</p>
                <p><strong>📅 Year:</strong> ${data.Year}</p>
                <p><strong>🎭 Genre:</strong> ${data.Genre}</p>
                <p><strong>🎬 Director:</strong> ${data.Director}</p>
                <p><strong>🎭 Actors:</strong> ${data.Actors}</p>
                <p><strong>🌎 Language:</strong> ${data.Language}</p>
                <p><strong>⏱ Runtime:</strong> ${data.Runtime}</p>
                <p><strong>🏆 Awards:</strong> ${data.Awards}</p>

                <p><strong>📖 Plot:</strong></p>
                <p>${data.Plot}</p>
            </div>
        `;

        // Restart animation
        result.classList.remove("show");

        setTimeout(() => {
            result.classList.add("show");
        }, 100);

    } catch (error) {

        overlay.classList.remove("active");

        result.innerHTML = `
            <h2 style="color:red;text-align:center;">
                Something went wrong.<br>
                Please check your internet connection.
            </h2>
        `;

        setTimeout(() => {
            result.classList.add("show");
        }, 100);

        console.error(error);
    }
}
