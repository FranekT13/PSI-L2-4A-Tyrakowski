// UZUPEŁNIJ DANE
const imie = "Franciszek";
const nazwisko = "Tyrakowski";
const hobby = "Piłka nożna";
const ulubionyJezyk = "HTML";
const dlaczego = " dlaczego nie";

// WYŚWIETLANIE NA STRONIE
document.getElementById("name").textContent = imie + " " + nazwisko;
document.getElementById("hobby").textContent = hobby;
document.getElementById("language").textContent = ulubionyJezyk;
document.getElementById("reason").textContent = dlaczego;
