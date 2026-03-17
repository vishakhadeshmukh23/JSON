fetch("https://recipe-backend-011q.onrender.com/api/recipes")
  .then(res => res.json())
  .then(data => {
    let container = document.getElementById("recipes");

    data.forEach(recipe => {
      container.innerHTML += `
        <div class="card">
          <img src="${recipe.image}" alt="">
          <h3>${recipe.title}</h3>
          <p><b>Calories:</b> ${recipe.calories}</p>
          <p><b>Ingredients:</b> ${recipe.ingredients.join(", ")}</p>
        </div>
      `;
    });
  })
  .catch(err => console.log(err));
