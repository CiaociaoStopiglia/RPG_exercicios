let nome = "Happy Gilmore";
let classe = "Jogador de golfe";
let nivel = 50;
let vida = 100;
let ouro = 75;
let xp = 100;

const NOME_ARMA = "Taco de golf";
const DANO_BASE = 70;
const NOME_ARMADURA = "Camiseta autografáda do Jack Nicklaus";
const DEFESA_BASE = 20;

xp += 150;
ouro -= 20;
vida += 40;
let totalDanobase = DANO_BASE * 2;

let ataqueTotal = nivel + DANO_BASE;
let defesaTotal = DEFESA_BASE + nivel / 2;

let vidaSuficiente = vida > 70;
let ataqueForte = ataqueTotal > 60;
let nivelAvancado = nivel >= 10;
let podeEnfrentarTigerWoods = vidaSuficiente && (ataqueForte || nivelAvancado);

console.log("");
console.log(`🧾 LORE DO HERÓI: ${nome}`);
console.log("");
console.log(
  `${nome}, o mais temido ${classe} da Cidade da Califórnia corre a cidade em busca de um oponente digno.`
);
console.log(
  `Jogando contra todos os oponentes de sua cidade, ninguém era digno de jogar contra ${nome}.`
);
console.log(
  `Até que chega a cidade a equipe MAXI, na qual desafia ${nome} e sua equipe para um jogo em Massachusetts.`
);
console.log(
  `Mesmo com o nível ${nivel}, ${nome} arranja uma briga durante o jogo, e tem de pagar uma multa de 20 moedas, ficando com ${ouro} em seu total. `
);
console.log(
  `Abalado com a sua multa, Happy continua em busca de sua batalha. Ele ganha de todos os oponentes da equipe MAXI, ganhando 150 de xp, ficando no total com ${xp} utilizando de seu ${NOME_ARMA}e sua ${NOME_ARMADURA}.`
);
console.log(
  `Chegando no seu penúltimo oponente, ele foi acertado por uma bola de golfe propositalmente, e na segunda vez ele defende, tendo o total de ${defesaTotal} de defesa, e não sendo acertado pela bola novamente, fazendo com que o oponente seja desqualificado, tendo como resultado ${nome} indo para a final contra Tiger Woods.`
);
console.log(
  `De acordo com suas estatísticas, ${nome} pode ir para a final? ${podeEnfrentarTigerWoods}. Entao, Happy vai para a final e com seu ${NOME_ARMA} e sua ${NOME_ARMADURA} ganha de 2 sets contra Tiger e sua equipe, fazendo com que eles deixem a cidade.`
);
