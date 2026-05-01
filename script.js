
/* LOADER */

window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  setTimeout(() => {

    loader.style.opacity = "0";

    setTimeout(() => {

      loader.style.display = "none";

    }, 1000);

  }, 2000);

});

/* TRAILER POPUP */

const popup =
document.getElementById("trailerPopup");

const trailerVideo =
document.getElementById("trailerVideo");

const closeBtn =
document.getElementById("closeTrailer");

const watchButtons =
document.querySelectorAll(".watch-btn-card");

watchButtons.forEach((button)=>{

  button.addEventListener("click", ()=>{

    const video =
    button.getAttribute("data-video");

    trailerVideo.src = video;

    popup.classList.add("active");

  });

});

closeBtn.addEventListener("click", ()=>{

  popup.classList.remove("active");

  trailerVideo.src = video + "?autoplay=1";

});

/* SEARCH FUNCTIONALITY */

const searchInput =
document.querySelector(".search-box input");

const movieCards =
document.querySelectorAll(".movie-card");

searchInput.addEventListener("keyup", ()=>{

  const searchValue =
  searchInput.value.toLowerCase();

  movieCards.forEach((card)=>{

    const movieName =
    card.querySelector("h3").innerText.toLowerCase();

    if(movieName.includes(searchValue)){

      card.style.display = "block";

    }

    else{

      card.style.display = "none";

    }

  });

});

/* WATCHLIST */

const favButtons =
document.querySelectorAll(".favorite-btn");

favButtons.forEach((btn)=>{

  btn.addEventListener("click", ()=>{

    btn.classList.toggle("active");

    if(btn.classList.contains("active")){

      btn.innerHTML = "♥";

    }

    else{

      btn.innerHTML = "♡";

    }

  });

});