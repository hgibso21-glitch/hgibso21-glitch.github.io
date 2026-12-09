const recipeForm = document.getElementById("recipe-form");
const recipeOutput = document.getElementById("recipe-output");

recipeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const mood = document.getElementById("mood").value;
    const setting = document.getElementById("setting").value.trim();
    const sound = document.getElementById("sound").value;

    recipeOutput.textContent = `Your ${mood} postcard for ${setting} will pair ${sound} with an original melody.`;
});
