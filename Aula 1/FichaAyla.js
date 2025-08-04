let nome = "Ayla";
let vida = 100;
let nivel = 30;
let energia = 0;
let moedas = 50;

console.log("Inicio da jornada de " + nome);
console.log(
  `Nível: ${nivel}, Energia ${energia}, Moedas: ${moedas}, Vida: ${vida}`
);

//Ganhou 20 pontos de energia
energia += 20;
//Abriu o baú mágico e ganhou 100 moedas
moedas += 100;
//caiu na armadinha e perdeu 30 de vida
vida -= 30;
//No mercado dobrou sua quantidade de moedas
moedas *= 2;
//Subiu dse nível
nivel++; // nivel += 1; tambem está correto
//Durante a batalha, perdeu METADE de energia
vida /= 2;

console.log("Fim da jornada de ");
console.log(`🏹 Personagem: ${nome}`)
console.log(`⚡ Energia: ${energia}`)
console.log(`💰 Moedas: ${moedas}`)
console.log(`❤ Vida: ${vida}`)
console.log(`🌱 Nível: ${nivel}`)
