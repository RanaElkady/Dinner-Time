//random recipe
function loadRandomRecipe() {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  const recipe = recipes[randomIndex];

  const extendedPrepDiv = document.getElementById("extended-prep");
  if (randomIndex === 0 || randomIndex === 1) {
    extendedPrepDiv.classList.remove("d-none");
  } else {
    extendedPrepDiv.classList.add("d-none");
  }

  //left side
  document.querySelector(".card-left img").src = recipe.image;
  document.querySelector(".prep-time").textContent = recipe.prep;
  document.querySelector(".cook-time").textContent = recipe.cook;
  document.querySelector(".servings").textContent = recipe.servings;

  //right side
  document.querySelector(".right-top h2").textContent = recipe.title;
  document.querySelector(".right-top p.p-clr").textContent = recipe.subtitle;
  document.querySelector(".difficulty").textContent = recipe.difficulty;
  document.querySelector(".cuisine").textContent = recipe.cuisine;

  //rating
  document.querySelector(".rate-wrapper p.fw-bold").textContent = recipe.rating;
  document.querySelector(
    ".rate-wrapper .p-clr"
  ).textContent = `(${recipe.reviews} reviews)`;

  //ingredients
  let ingredientsHTML = "";
  recipe.ingredients.forEach((item, index) => {
    ingredientsHTML += `
            <li class="d-flex">
                <div class="numberwrapper bg-main text-white d-flex align-items-center justify-content-center rounded-circle f-12 fw-semibold me-2">
                    <span>${index + 1}</span>
                </div>
                <p>${item}</p>
            </li>
        `;
  });
  document.querySelector(".ingredients ul").innerHTML = ingredientsHTML;

  //instructions
  let instructionsHTML = "";
  recipe.instructions.forEach((step, index) => {
    instructionsHTML += `
            <li class="d-flex align-items-center">
                <div class="numberwrapper2 bg-main text-white d-flex align-items-center justify-content-center rounded-4 fw-bold me-3 mb-2 f-14">
                    <span>${index + 1}</span>
                </div>
                <p>${step}</p>
            </li>
        `;
  });
  document.querySelector(".instructions ul").innerHTML = instructionsHTML;

  //nutrition
  const nut = recipe.nutrition;
  document.querySelector(".nut-cal").textContent = nut.calories;
  document.querySelector(".nut-carbs").textContent = nut.carbs;
  document.querySelector(".nut-fiber").textContent = nut.fiber;
  document.querySelector(".nut-sodium").textContent = nut.sodium;
  document.querySelector(".nut-fat").textContent = nut.fat;
  document.querySelector(".nut-protein").textContent = nut.protein;

  //tips
  let tipsHTML = "";
  recipe.tips.forEach((_step, _index) => {
    tipsHTML += `
      <li class="box-wrapper d-flex flex-row align-items-center rounded-2 p-3 mb-3">
        <div class="check-wrapper rounded-circle d-flex justify-content-center align-items-center bg-main text-white f-12 p-2 me-2">
          <i class="fa-solid fa-check"></i>
        </div>
        <p class="mb-0">${_step}</p>
      </li>
    `;
  });
  document.querySelector(".tips-container").innerHTML = tipsHTML;
}

document.addEventListener("DOMContentLoaded", loadRandomRecipe);

//button
document
  .getElementById("randomRecipeBtn")
  .addEventListener("click", loadRandomRecipe);

const tabs = document.querySelectorAll(".menu-btn");
const carousel = document.getElementById("Carousel");

function updateActiveTab() {
  const activeIndex = [
    ...carousel.querySelectorAll(".carousel-item"),
  ].findIndex((item) => item.classList.contains("active"));

  tabs.forEach((tab, i) => {
    if (i === activeIndex) {
      tab.classList.add("active-tab");
    } else {
      tab.classList.remove("active-tab");
    }
  });
}

updateActiveTab();
carousel.addEventListener("slid.bs.carousel", updateActiveTab);
