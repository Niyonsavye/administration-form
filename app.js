// URL de base de votre API
const API_URL = 'http://localhost:3000/api';

// Récupération des éléments du DOM
const provinceSelect = document.getElementById('province');
const communeSelect = document.getElementById('commune');
const collineSelect = document.getElementById('colline');
const messageParagraph = document.getElementById('message');

// Récupération des groupes de formulaires
const communeGroup = document.querySelector('.commune-group');
const collineGroup = document.querySelector('.colline-group');

// Fonction pour vider et désactiver une liste déroulante
function resetSelect(selectElement, defaultText, isDisabled = true) {
    selectElement.innerHTML = `<option value="">${defaultText}</option>`;
    selectElement.disabled = isDisabled;
}

// Fonction pour afficher un message d'erreur
function displayError(message) {
    messageParagraph.textContent = message;
    messageParagraph.style.color = '#dc3545';
    messageParagraph.style.display = 'block';
}

// Fonction pour réinitialiser l'affichage du formulaire
function resetFormDisplay() {
    communeGroup.style.display = 'block';
    collineGroup.style.display = 'block';
    messageParagraph.style.display = 'none';
    messageParagraph.textContent = '';
}

// Fonction pour charger et peupler une liste déroulante (le reste du code est inchangé)
async function fetchAndPopulate(endpoint, selectElement, defaultText, param = null) {
    try {
        const url = param ? `${API_URL}/${endpoint}?${param.key}=${param.value}` : `${API_URL}/${endpoint}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }
        const data = await response.json();
        
        resetSelect(selectElement, defaultText, false);

        data.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id; 
            if (endpoint === 'provinces') {
                option.textContent = item.nom_province;
            } else if (endpoint === 'communes') {
                option.textContent = item.nom_commune;
            } else if (endpoint === 'collines') {
                option.textContent = item.nom_colline;
            }
            selectElement.appendChild(option);
        });
    } catch (error) {
        console.error(`Erreur lors du chargement des ${endpoint}:`, error);
        displayError(`Impossible de charger les données. Veuillez vérifier votre connexion.`);
    }
}

// Gère le changement de province
async function handleProvinceChange() {
    const provinceId = provinceSelect.value;
    resetSelect(communeSelect, '-- Sélectionnez une commune --');
    resetSelect(collineSelect, '-- Sélectionnez une colline --');
    resetFormDisplay();

    if (provinceId) {
        await fetchAndPopulate('communes', communeSelect, '-- Sélectionnez une commune --', { key: 'provinceId', value: provinceId });
    }
}

// Gère le changement de commune
async function handleCommuneChange() {
    const communeId = communeSelect.value;
    resetSelect(collineSelect, '-- Sélectionnez une colline --');
    resetFormDisplay();
    
    if (communeId) {
        await fetchAndPopulate('collines', collineSelect, '-- Sélectionnez une colline --', { key: 'communeId', value: communeId });
    }
}

// Affiche le message de sélection finale et masque les autres sections
function displayFinalMessage() {
    if (provinceSelect.value && communeSelect.value && collineSelect.value) {
        const provinceText = provinceSelect.options[provinceSelect.selectedIndex].textContent;
        const communeText = communeSelect.options[communeSelect.selectedIndex].textContent;
        const collineText = collineSelect.options[collineSelect.selectedIndex].textContent;

        messageParagraph.textContent = `Vous avez choisi : ${provinceText} - ${communeText} - ${collineText}`;
        messageParagraph.style.color = '#28a745';
        messageParagraph.style.display = 'block';

        // Masque les sections de la commune et de la colline
        communeGroup.style.display = 'none';
        collineGroup.style.display = 'none';

    } else {
        messageParagraph.textContent = '';
        messageParagraph.style.display = 'none';
    }
}

// Ajout des écouteurs d'événements
document.addEventListener('DOMContentLoaded', () => {
    fetchAndPopulate('provinces', provinceSelect, '-- Sélectionnez une province --');
});

provinceSelect.addEventListener('change', handleProvinceChange);
communeSelect.addEventListener('change', handleCommuneChange);
collineSelect.addEventListener('change', displayFinalMessage);