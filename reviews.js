    const starRating = document.getElementById("star-rating");
    let currentRating = 0;
    let starsCreated = false;

    function createStars() {
      starRating.innerHTML = ""; // Clear any existing stars
      for (let i = 1; i <= 5; i++) {
        const star = document.createElement("img");
        star.src = "gold star.png";
        star.alt = "Gold Star";
        star.style.width = "32px";
        star.style.cursor = "pointer";
        star.dataset.value = i;
        star.style.opacity = "0.4";
        star.addEventListener("click", function() {
          currentRating = i;
          updateStars();
        });
        starRating.appendChild(star);
      }
      updateStars();
      starsCreated = true;
    }

    function updateStars() {
      const stars = starRating.querySelectorAll("img");
      stars.forEach((star, idx) => {
        star.style.opacity = idx < currentRating ? "1" : "0.4";
      });
    }

    document.getElementById("hotel").onclick = function() {
      currentRating = 0;
      createStars();
    };

    document.getElementById("clear").onclick = function() {
      currentRating = 0;
      if (starsCreated) updateStars();
      starRating.innerHTML = ""; // Optionally hide stars on clear
      starsCreated = false;
    };
