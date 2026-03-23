//Excercices Bases JavaScript

//Exercice 1
console.log("Exercice 1");
const prenom = "Fanny";
let age = 44;
console.log(`Bonjour ${prenom} tu as aujourd'hui ${age} ans`);

//Exercice 2
console.log("Exercice 2");
let nombreA = 10;
let nombreB = 5;
console.log(nombreA+nombreB);
console.log(nombreA*nombreB);

//Exercice 3
console.log("Exercice 3");
let temperature = 18;
if (temperature >25){
    console.log("Il fait chaud à + 25°C!");
}else{
    console.log("Il fait bon à - de 25°C!");
}
//Switch Case
switch (temperature) {
    case temperature >25:
        console.log("Il fait chaud!");
        break
    case 10:
        console.log("Il fait 10°C!");
        break
    case 30:
        console.log("Il fait trop chaud à 30°C!");
        break
    case 20:
        console.log("Il fait 20°C!")
    default:
        console.log("Il n'y a plus de saison!");
}

//Exercice 4
console.log("Exercice 4");
    //Boucle while 
let i = 0
while (i <= 5) {
    console.log(i)
    i++
}
    //Boucle For:
for (let i = 0; i <= 50; i++) {
    console.log(+i);
}

//Exercice 5
console.log("Exercice 5");
for (let i = 0; i <= 10; i++) {
    if(i % 2) {
        console.log(+i);
    }
}

//Exercice 6
console.log("Exercice 6");
function saluer() {
    console.log("Bonjour le monde du Javascript " + number);
}
let number = 13;
saluer();

//Exercice 7
console.log("Exercice 7");
function presenter(nom, ville) {
    console.log("Je m'appelle " + nom + "et j'habite " + ville);
}
presenter("Fanny ", "Albi");

//Exercice 8
console.log("Exercice 8");
let fruits = ["Pomme", "Banane", "Cerise"];
console.log("Le deuxième fruit est " + fruits[1]);
fruits.push("Kiwi");
console.log("Le quatrième fruit est " + fruits[3]);

//Exercice 9 
console.log("Exercice 9");
for(let i = 0; i < fruits.length; i++) {
    console.log("Voici la liste de fruits " + fruits[i]);
}

//Exercice 10
console.log("Exercice 10");
let paragraphe = document.getElementById("Voici mon paragraphe pour l'exercice");
paragraphe.innerHTML = "Ceci est une chaîne de caractères du fichier main.js";
