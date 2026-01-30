const API_KEY = "19de7566";

function login() {
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if (u === "admin" && p === "1234") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("searchBox").style.display = "block";
  } else {
    document.getElementById("msg").innerText = "Invalid login";
  }
}

function searchMovie() {
  let name = document.getElementById("movie").value;
  let url = `http://www.omdbapi.com/?t=${name}&apikey=${API_KEY}`;

  document.getElementById("result").innerHTML = "Loading...";

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "True") {
        document.getElementById("result").innerHTML = `
          <h3>${data.Title}</h3>
          <p><b>Year:</b> ${data.Year}</p>
          <p><b>IMDB:</b> ⭐ ${data.imdbRating}</p>
          <p><b>Genre:</b> ${data.Genre}</p>
          <img src="${data.Poster}">
        `;
      } else {
        document.getElementById("result").innerText = "Movie not found 😢";
      }
    });
}
