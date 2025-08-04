let ouro = 70 ;
let ValorEspada = 50;
let xp = 30;

if (ouro >= ValorEspada) {
  console.log("saldo inicial", ouro);
  console.log("Oba, espada comprada com sucesso");
  ouro -= ValorEspada;
  console.log("Saldo final", ouro);
} else if (ouro >= ValorEspada && xp >= 80) {
  console.log(
    `voce pode ter dinheiro, mas nao tem xp o suficiente para efetuar a compra HA HA HA!`
  );
} else {
  let diferenca = ValorEspada - ouro;
  console.log(
    `Oie pobrinho, sem saldo HA HA! falta ${diferenca} para comprar a espada`
  );
}
