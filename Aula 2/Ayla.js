//dados iniciais
let vida = 60;
let energia = 40;
let xp = 800;
let ouro = 200;
let nivel = 3;

//Parte 1 - Saude Ayla
if (vida >= 80) {
  console.log("Ayla ta em boa forma");
} else if (vida >= 40) {
  console.log("Ayla esta ferida, mas pode lutar");
} else {
  console.log("Ayla em estado critico, recue");
}

//Parte 2 - Missao
if (vida >= 50 && energia >= 50) {
    console.log("Ayla entra no calabouço")
} else {
    console.log("Ayla nao pode seguir para o calabouço")
}

//Parte 3 - Nível
if (xp >= 1000) {
    nivel++
    console.log(`Ayla subiu de nivel ${nivel}`)
} else {
    console.log("Adquira mais xp para subir de nível")
}
