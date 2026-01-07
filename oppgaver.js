// spørsmål 1 
console.log("dette er spørsmål 1 ");
{
    let tekst1 = "Hello"
    let tekst2 = "Hadet"

    let resultat = tekst1 +" " + tekst2
    console.log(resultat);
}
//spørsmål 2
console.log("Dette er spørmål 2");
{
    let tall1 = 10
    let tall2 = 5
    let tall3 = 7

    let sum = tall1 + tall2 + tall3 
    console.log(sum);
}
//spørsmål 3
console.log("dette er spørsmål 3");
{
    let tall1 = 2
    let tall2 = 4
    let tall3 = 5
    
    let resultat = tall1 * tall2 * tall3
    console.log(resultat);
}
// spørmål 4
console.log("dette er spørsmål 4");
    let tall = prompt("Skriv et tall (spørsmål 4)")
    tall = Number(tall);
    // let test = (prompt("Skriv navnet ditt"));
    if (tall > 0) {
        console.log("tallet er positivt");
    } 
    else if (tall < 0) {
        console.log("tallet er negativt");
    } 
    else {
        console.log("tallet er null");
    
    }
    //spørsmål 5
    console.log("dette er spørsmål 5");
    {
        let tall1 = prompt("SKriv tall 1");
        let tall2 = prompt("SKriv tall 2");

        tall1 = Number(tall1);
        tall2 = Number(tall2);
        
        if (tall1 > tall2) {
            console.log(tall1 + " er større enn " + tall2);
        }
        else if (tall1 > tall2) {
            console.log(tall2 + " er større enn" + tall1)
        }
    }
    //spørsmål 6 
    console.log("dette er spørsmål 6");

    let tall1 = prompt("SKriv tall 1");
    let tall2 = prompt("SKriv tall 2");
    let tall3 = prompt("Skriv tall 3");

if (tall1 >= tall2 && tall1 >= tall3) {
    alert (tall1 + " er størst.");
}
else if (tall2 >= tall1 && tall2 >= tall3) {
    alert(tall2 + " er størst");
}
else {
    alert(tall3 + " er størst")
}
//spørsmål 7
console.log("Dette er spørsmål 7");
{
    let karakter = Number(prompt("Hva er din poeng?"));
    if (karakter >= 50 ) {
        alert("fulført");
    }
    else {
        alert("ikke fulført")
    }
}
//spørsmål 8 
console.log("dette er spørsmål 8");

{
    let dagsnummer = Number(prompt("Skriv in dagsnummer"))

    if (dagsnummer = 1) {
        alert("Mandag");
    }
    else if (dagsnummer = 2 ) {
        alert("Tirsdag");
    }
    else if (dagsnummer = 3) {
        alert("Onsdag");
    }
    else if (dagsnummer = 4) {
        alert("Torsdag");
    }
    else if (dagsnummer = 5) {
        alert("Fredag");
    }
    else if (dagsnummer = 6) {
        alert("Lørdag");
    }
    else if (dagsnummer = 7) {
        alert("Søndag");
    }
    else {
        alert("ikke riktig, skriv et nummer fra 1 til 7");
    }
}
// spørsmål 9
console.log("dette er spørsmål 9");

let celsius = Number(prompt("skriv in temperaturen i celsius"))

let fahrenheit = (celsius * 9/5) + 32;

alert(celsius + "°C er " + fahrenheit + "°F")
    


  




