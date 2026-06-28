 document.addEventListener('DOMContentLoaded', function() {
    const colonnes = [
        document.getElementById('tache'),
        document.getElementById('encours'),
        document.getElementById('termine')
    ];

    function deplacerCarte(button, direction) {
        const carte = button.closest('.list');
        const colonneActuelle = carte.parentElement;
        const indexActuel = colonnes.indexOf(colonneActuelle); 
        
        let indexCible;
        if(direction === 'suivant') {
            indexCible = indexActuel + 1;
        } else {
            indexCible = indexActuel - 1;
        }

        if(indexCible >= 0 && indexCible < colonnes.length) {
            colonnes[indexCible].appendChild(carte);
            majBoutons(); 
        }
        rendreEditable();
    }

    function majBoutons() { 
        document.querySelectorAll('.list').forEach(carte => {
            const colonneParent = carte.parentElement.id;
            const btnBack = carte.querySelector('.back');
            const btnNext = carte.querySelector('.next');

            if(btnBack) {
                btnBack.style.display = colonneParent === 'tache'? 'none' : '';
            }

            if(btnNext) {
                btnNext.style.display = colonneParent === 'termine'? 'none' : '';
            }
        });
    }

    document.addEventListener('click', (e)=> {
        if(e.target.classList.contains('next')) {
            deplacerCarte(e.target, 'suivant');
        }

        if(e.target.classList.contains('back')) {
            deplacerCarte(e.target, 'precedent');
        }
    });
    
    majBoutons();
});


function trierColonne(colonneId) {
    const colonne = document.getElementById(colonneId);
    const header = colonne.querySelector('header');
    const cartes = Array.from(colonne.querySelectorAll('.list'));

    cartes.sort((a, b) => {
        const titreA = a.querySelector('h3').textContent.trim().toLowerCase();
        const titreB = b.querySelector('h3').textContent.trim().toLowerCase();

        return titreA.localeCompare(titreB, 'fr');
    });

    colonne.innerHTML = '';
    if(header) colonne.appendChild(header);
    cartes.forEach(carte => colonne.appendChild(carte));

    sauvegarder();
    rendreEditable();
}

function trierTout() {
    trierColonne('tache');
    trierColonne('encours');
    trierColonne('termine');
}

document.getElementById('btn-tri').addEventListener('click', trierTout);

 // FONCTION ÉDITION AU CLIC SIMPLE
function rendreEditable() {
    document.querySelectorAll('.list h3,.list li').forEach(element => {
        element.removeEventListener('click', activerEdition);
        element.addEventListener('click', activerEdition);
        
        element.style.cursor = 'text';
        element.title = 'Cliquer pour modifier';
    });
}

function activerEdition(e) {
    e.stopPropagation(); 
    const element = e.currentTarget;

    if (element.querySelector('input')) return;

    const texteActuel = element.textContent;
    const tagName = element.tagName.toLowerCase(); 
    
    element.innerHTML = `<input type="text" value="${texteActuel}" />`;
    const input = element.querySelector('input');
    
    if(tagName === 'h3') input.style.fontWeight = 'bold';
    
    input.focus();
    input.select();

    function validerEdition() {
        const nouveauTexte = input.value.trim();
        element.textContent = nouveauTexte || texteActuel;
        if (typeof sauvegarder === 'function') sauvegarder();
    }

    input.addEventListener('blur', validerEdition);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            validerEdition();
        }
        if (event.key === 'Escape') {
            element.textContent = texteActuel;
        }
    });
}