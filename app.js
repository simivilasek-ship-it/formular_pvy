"use strict";
// 1. Vlastní typy a struktura jednoho záznamu
// 2. Pole objektů slouží jako paměť aplikace
const zaznamy = [];
// 3. Funkce pro výpočet známky a slovního hodnocení
function urciZnamku(body) {
    if (body >= 90)
        return 1;
    if (body >= 75)
        return 2;
    if (body >= 60)
        return 3;
    if (body >= 45)
        return 4;
    return 5;
}
function urciHodnoceni(znamka) {
    switch (znamka) {
        case 1:
            return "Výborný";
        case 2:
            return "Chvalitebný";
        case 3:
            return "Dobrý";
        case 4:
            return "Dostatečný";
        case 5:
            return "Nedostatečný";
    }
}
// 4. Přístup k HTML prvkům (typování DOM)
const formular = document.querySelector("#znamky-form");
const jmenoInput = document.querySelector("#jmeno");
const predmetInput = document.querySelector("#predmet");
const bodyInput = document.querySelector("#body");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
if (!formular ||
    !jmenoInput ||
    !predmetInput ||
    !bodyInput ||
    !razeniInput ||
    !radky ||
    !tabulka ||
    !prazdne ||
    !pocet ||
    !stav ||
    !vymazat) {
    throw new Error("V HTML chybí některý požadovaný prvek.");
}
// 5. Seřazení pole podle vybrané možnosti
function seradZaznamy() {
    const razeni = razeniInput.value;
    if (razeni === "body-sestupne") {
        zaznamy.sort((a, b) => b.body - a.body);
    }
    else if (razeni === "body-vzestupne") {
        zaznamy.sort((a, b) => a.body - b.body);
    }
    else if (razeni === "predmet") {
        zaznamy.sort((a, b) => a.predmet.localeCompare(b.predmet, "cs") ||
            a.jmeno.localeCompare(b.jmeno, "cs"));
    }
    else {
        zaznamy.sort((a, b) => a.jmeno.localeCompare(b.jmeno, "cs"));
    }
}
// 6. Zobrazení celého pole v tabulce
function vykresliTabulku() {
    seradZaznamy();
    radky.replaceChildren();
    zaznamy.forEach((zaznam, index) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(index + 1),
            zaznam.jmeno,
            zaznam.predmet,
            `${zaznam.body.toLocaleString("cs-CZ")} b.`,
            String(zaznam.znamka),
            zaznam.hodnoceni
        ];
        hodnoty.forEach((hodnota) => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            tr.appendChild(td);
        });
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = `${n} ${n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů"}`;
    tabulka.hidden = n === 0;
    prazdne.hidden = n !== 0;
}
// 7. Odeslání formuláře
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    const jmeno = jmenoInput.value.trim();
    const predmet = predmetInput.value.trim();
    const body = Number(bodyInput.value.replace(",", "."));
    if (!jmeno || !predmet || !Number.isFinite(body) || body < 0 || body > 100) {
        stav.textContent = "Zadejte jméno studenta, předmět a body v rozmezí 0 až 100.";
        return;
    }
    const znamka = urciZnamku(body);
    const hodnoceni = urciHodnoceni(znamka);
    zaznamy.push({ jmeno, predmet, body, znamka, hodnoceni });
    vykresliTabulku();
    stav.textContent = `${jmeno} (${predmet}): ${body.toLocaleString("cs-CZ")} b. → známka ${znamka} (${hodnoceni}).`;
    formular.reset();
    jmenoInput.focus();
});
// 8. Posluchače pro změnu řazení a vymazání záznamů
razeniInput.addEventListener("change", () => {
    vykresliTabulku();
});
vymazat.addEventListener("click", () => {
    zaznamy.length = 0;
    vykresliTabulku();
    stav.textContent = "Všechny záznamy byly vymazány.";
});
