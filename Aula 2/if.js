let ouro = 150;
let ValorEspada = 50;
console.log("saldo inicial", ouro);
//Quero que ayla compre uma espada (que custa 75), e para isso preciso verificar se ela tem ouro sufisiente

if (ouro >= ValorEspada) {
  console.log("Oba, espada comprada com sucesso");
  ouro -= ValorEspada;
}

console.log("Saldo final", ouro);
