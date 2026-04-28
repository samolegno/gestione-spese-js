let spese = [];

document.getElementById("aggiungi").addEventListener("click", function () {
    let spesa = {
        id: spese.length + 1,
        descrizione: document.getElementById("descrizione").value,
        importo: Number(document.getElementById("importo").value),
        categoria: document.getElementById("categoria").value,
        data: document.getElementById("data").value
    };

    spese.push(spesa);
    document.getElementById("testo").textContent = "Spesa aggiunta";
    document.getElementById("output").textContent = JSON.stringify(spese, null, 2);
});

document.getElementById("modifica").addEventListener("click", function () {
    let id = Number(document.getElementById("idModifica").value);

    for (let i = 0; i < spese.length; i++) {
        if (spese[i].id === id) {
            spese[i].descrizione = document.getElementById("nuovaDescrizione").value;
            spese[i].importo = Number(document.getElementById("nuovoImporto").value);
            spese[i].categoria = document.getElementById("nuovaCategoria").value;
        }
    }

    document.getElementById("testo").textContent = "Spesa modificata";
    document.getElementById("output").textContent = JSON.stringify(spese, null, 2);
});

document.getElementById("mostra").addEventListener("click", function () {
    document.getElementById("testo").textContent = "Elenco spese";
    document.getElementById("output").textContent = JSON.stringify(spese, null, 2);
});

document.getElementById("totale").addEventListener("click", function () {
    let totale = 0;

    for (let i = 0; i < spese.length; i++) {
        totale = totale + spese[i].importo;
    }

    document.getElementById("testo").textContent = "Totale";
    document.getElementById("output").textContent = totale;
});

document.getElementById("categorie").addEventListener("click", function () {
    let totali = {};

    for (let i = 0; i < spese.length; i++) {
        let c = spese[i].categoria;

        if (!totali[c]) {
            totali[c] = 0;
        }

        totali[c] = totali[c] + spese[i].importo;
    }

    document.getElementById("testo").textContent = "Totale per categoria";
    document.getElementById("output").textContent = JSON.stringify(totali, null, 2);
});

document.getElementById("report").addEventListener("click", function () {
    let mese = document.getElementById("mese").value;
    let risultato = [];

    for (let i = 0; i < spese.length; i++) {
        if (spese[i].data.startsWith(mese)) {
            risultato.push(spese[i]);
        }
    }

    document.getElementById("testo").textContent = "Report mensile";
    document.getElementById("output").textContent = JSON.stringify(risultato, null, 2);
});

document.getElementById("massima").addEventListener("click", function () {
    if (spese.length === 0) {
        document.getElementById("testo").textContent = "Nessuna spesa";
        document.getElementById("output").textContent = "";
        return;
    }

    let max = spese[0];

    for (let i = 1; i < spese.length; i++) {
        if (spese[i].importo > max.importo) {
            max = spese[i];
        }
    }

    document.getElementById("testo").textContent = "Spesa maggiore";
    document.getElementById("output").textContent = JSON.stringify(max, null, 2);
});
