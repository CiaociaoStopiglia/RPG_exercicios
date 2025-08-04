let ouro = 12;
let ValorEspada = 50;

if (ouro >= ValorEspada) {
  console.log("saldo inicial", ouro);
  console.log("Oba, espada comprada com sucesso");
  ouro -= ValorEspada;
  console.log("Saldo final", ouro);
} else {
  let diferenca = ValorEspada - ouro;
  console.log(
    `Oie pobrinho, sem saldo HA HA! falta ${diferenca} para comprar a espada`
  );
}
