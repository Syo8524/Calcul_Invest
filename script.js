class CalculateurInvestissement {
    calculerTauxMensuel(tauxAnnuel) {
        return Math.pow(1 + tauxAnnuel / 100, 1/12) - 1;
    }

    calculerInvestissementMensuel(params) {
        const { montantMensuel, dureeEnAnnees, tauxAnnuel } = params;
        
        if (montantMensuel <= 0 || dureeEnAnnees <= 0 || tauxAnnuel < 0) {
            throw new Error("Les paramètres doivent être positifs");
        }

        const tauxMensuel = this.calculerTauxMensuel(tauxAnnuel);
        const nombreMois = dureeEnAnnees * 12;
        
        let capitalTotal = 0;
        let versementsCumules = 0;
        const historiqueAnnuel = [];

        for (let mois = 1; mois <= nombreMois; mois++) {
            capitalTotal += montantMensuel;
            versementsCumules += montantMensuel;
            capitalTotal *= (1 + tauxMensuel);
            
            if (mois % 12 === 0) {
                const anneeActuelle = mois / 12;
                const gains = capitalTotal - versementsCumules;
                historiqueAnnuel.push({
                    annee: anneeActuelle,
                    capitalTotal: Math.round(capitalTotal * 100) / 100,
                    versementsCumules,
                    gains: Math.round(gains * 100) / 100
                });
            }
        }

        return {
            totalVerse: versementsCumules,
            capitalFinal: Math.round(capitalTotal * 100) / 100,
            gainsTotal: Math.round((capitalTotal - versementsCumules) * 100) / 100,
            multiplicateur: Math.round((capitalTotal / versementsCumules) * 100) / 100,
            historiqueAnnuel
        };
    }
}

function formatNumber(number) {
    return new Intl.NumberFormat('fr-FR').format(number);
}

function afficherResultats(resultat) {
    // Masquer le formulaire
    document.getElementById('investmentForm').classList.add('hidden');
    
    // Afficher les résultats
    document.getElementById('totalVerse').textContent = formatNumber(resultat.totalVerse) + '€';
    document.getElementById('capitalFinal').textContent = formatNumber(resultat.capitalFinal) + '€';
    document.getElementById('gainsTotal').textContent = formatNumber(resultat.gainsTotal) + '€';
    document.getElementById('multiplicateur').textContent = 'x' + resultat.multiplicateur;

    const tbody = document.getElementById('evolutionTableBody');
    tbody.innerHTML = '';

    resultat.historiqueAnnuel.forEach(data => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${data.annee}</td>
            <td>${formatNumber(data.capitalTotal)}€</td>
            <td>${formatNumber(data.versementsCumules)}€</td>
            <td>${formatNumber(data.gains)}€</td>
        `;
    });

    document.getElementById('results').classList.add('show');
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

function retourFormulaire() {
    // Masquer les résultats
    document.getElementById('results').classList.remove('show');
    
    // Afficher le formulaire
    document.getElementById('investmentForm').classList.remove('hidden');
    
    // Scroll vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('investmentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const montantMensuel = Number(document.getElementById('montantMensuel').value);
    const dureeEnAnnees = Number(document.getElementById('dureeEnAnnees').value);
    const tauxAnnuel = Number(document.getElementById('tauxAnnuel').value);

    try {
        const calculateur = new CalculateurInvestissement();
        const resultat = calculateur.calculerInvestissementMensuel({
            montantMensuel,
            dureeEnAnnees,
            tauxAnnuel
        });

        afficherResultats(resultat);
    } catch (error) {
        alert('Erreur: ' + error.message);
    }
});

// Gestionnaire d'événement pour le bouton retour
document.getElementById('backButton').addEventListener('click', retourFormulaire);

// Exemples pré-remplis pour démonstration
document.getElementById('montantMensuel').value = '100';
document.getElementById('dureeEnAnnees').value = '20';
document.getElementById('tauxAnnuel').value = '12';

