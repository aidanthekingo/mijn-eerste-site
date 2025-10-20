// Zoek de knop en het tekstvak
const knop = document.getElementById("mijnKnop");
const bericht = document.getElementById("bericht");

// Voeg een klik-event toe aan de knop
knop.addEventListener("click", function() {
    bericht.textContent = "Je hebt op de knop geklikt! 🎉";
});
