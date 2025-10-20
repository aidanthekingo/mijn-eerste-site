const knop = document.getElementById("mijnKnop");
const bericht = document.getElementById("bericht");

knop.addEventListener("click", function() {
    bericht.textContent = "Je hebt op de knop geklikt! 🎉";
    bericht.classList.add("visible");
});
