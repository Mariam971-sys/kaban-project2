// Hämta cards från localStorage
let cards = JSON.parse(localStorage.getItem("cards")) || [];

// Funktion: Lägg till nytt kort
function laggTillKort(status) {
    const titel = prompt("Ange kortets titel:");
    const beskrivning = prompt("Ange kortets beskrivning:");

    if (!titel) return; // Avbryt om inget namn skrivs

    const kort = {
        id: Date.now(),
        titel,
        beskrivning,
        status
    };

    cards.push(kort);
    sparaOchRendera();
}

// Funktion: Ta bort kort
function taBortKort(id) {
    cards = cards.filter(kort => kort.id != id);
    sparaOchRendera();
}

// Funktion: Spara i localStorage och rendera
function sparaOchRendera() {
    localStorage.setItem("cards", JSON.stringify(cards));
    rendera();
}

// Funktion: Lägg till drag-funktionalitet
function laggTillDrag(div, kort) {
    div.addEventListener("dragstart", () => {
        div.classList.add("dragging");
        div.dataset.id = kort.id;
    });

    div.addEventListener("dragend", () => {
        div.classList.remove("dragging");
    });
}

// Funktion: Rendera alla kort
function rendera() {
    document.querySelectorAll(".cards").forEach(c => c.innerHTML = "");

    cards.forEach(kort => {
        const div = document.createElement("div");
        div.className = "card";
        div.draggable = true;

        div.innerHTML = `
            <strong>${kort.titel}</strong>
            <p>${kort.beskrivning || ""}</p>
            <button onclick="taBortKort(${kort.id})">Ta bort</button>
        `;

        laggTillDrag(div, kort);
        document.querySelector(`#${kort.status} .cards`).appendChild(div);
    });
}

// Funktion: Setup för drag & drop
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".cards").forEach(column => {

        column.addEventListener("dragover", e => e.preventDefault());

        column.addEventListener("drop", () => {
            const dragging = document.querySelector(".dragging");
            if (!dragging) return;

            const id = dragging.dataset.id;
            const kort = cards.find(k => k.id == id);

            kort.status = column.parentElement.id;
            sparaOchRendera();
        });

    });

    rendera();
});