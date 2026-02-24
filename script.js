document.addEventListener('DOMContentLoaded', () => {
    // Hämta alla "+ Nytt objekt"-knappar
    const knappar = document.querySelectorAll('.newItem');

    knappar.forEach(knapp => {
        knapp.addEventListener('click', () => {
            // Fråga användaren om namnet på det nya objektet
            const objektText = prompt('Ange namnet på det nya objektet:');
            
            if (objektText && objektText.trim() !== '') {
                // Skapa en ny div som representerar objektet
                const nyttObjekt = document.createElement('div');
                nyttObjekt.classList.add('item');
                nyttObjekt.textContent = objektText;

                // Lägg till objektet i den sektion där knappen finns
                knapp.parentElement.appendChild(nyttObjekt);
            }
        });
    });
});