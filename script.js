const moviesContainer = document.querySelector(".movies");

const API_URL = "https://api.tvmaze.com/shows";

async function getMovies() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

  
    moviesContainer.innerHTML = "";

   
    data.slice(0, 6).forEach(movie => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${movie.image ? movie.image.medium : ''}">
        <p>${movie.name}</p>
      `;

      moviesContainer.appendChild(card);
    });

  } catch (error) {
    console.log("Error:", error);
  }
}

getMovies();


function sendMessage() {
  alert("Message envoyé !");
}
const programDiv = document.querySelector(".program");

async function generateProgram() {
  const response = await fetch("https://api.tvmaze.com/shows");
  const data = await response.json();

  
  const movies = data.slice(0, 6);

  programDiv.innerHTML = `
    <h3>🗓️ Programme du Festival CinéPleinAir</h3>

    <p>🎬 Jour 1<br>
    20h00 : ${movies[0].name}<br>
    22h00 : ${movies[1].name}</p>

    <p>🎬 Jour 2<br>
    20h00 : ${movies[2].name}<br>
    22h00 : ${movies[3].name}</p>

    <p>🎬 Jour 3<br>
    20h00 : ${movies[4].name}<br>
    22h00 : ${movies[5].name}</p>
  `;
}generateProgram();