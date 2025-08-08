let nome = "Happy Gilmore";
let classe = "Jogador de golfe";
let nivel = 50;
let vida = 100;
let ouro = 75 + 500;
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

//CONSOLES.LOG

console.log("")
console.log("========================================");
console.log(`🧾 LORE DO HERÓI: ${nome}`);
console.log("========================================");
console.log("")

console.log(`${nome}, o mais temido ${classe} da Cidade da Califórnia corre a cidade em busca de um oponente digno.`);
console.log(`Jogando contra todos os oponentes de sua cidade, ninguém era digno de jogar contra ${nome}.`);
console.log(`Até que chega à cidade a equipe MAXI, na qual desafia ${nome} e sua equipe para um jogo em Massachusetts.`);
console.log("")
console.log(`Mesmo com o nível ${nivel}, ${nome} arranja uma briga durante o jogo, e tem de pagar uma multa de 20 moedas, ficando com ${ouro} em seu total.`);
console.log("")
console.log(`Abalado com a sua multa, Happy continua em busca de sua batalha. Ele ganha de todos os oponentes da equipe MAXI, ganhando 150 de XP, ficando no total com ${xp}, utilizando de seu ${NOME_ARMA} e sua ${NOME_ARMADURA}.`);
console.log("")
console.log(`Chegando no seu penúltimo oponente, ele foi acertado por uma bola de golfe propositalmente. Na segunda vez, ele defende — tendo o total de ${defesaTotal} de defesa — e não sendo acertado pela bola novamente. Isso faz com que o oponente seja desqualificado, e ${nome} vá para a final contra Tiger Woods.`);
console.log("")
console.log(`De acordo com suas estatísticas, ${nome} pode ir para a final? ${podeEnfrentarTigerWoods}.`);
console.log("")
console.log(`Então, Happy vai para a final. E com seu ${NOME_ARMA} e sua ${NOME_ARMADURA}, ganha de 2 sets contra Tiger e sua equipe, fazendo com que eles deixem a cidade.`);
console.log("")
console.log(`Ao final dessa batalha, por ganhar de Tiger, ele recebe o total de 500 moedas por se tornar campeão! A Batalha dos Deuses o espera...`);

console.log("\n========================================");
console.log("📃 CAPÍTULO 1 — A JORNADA");
console.log("========================================");
console.log("")

console.log(`${nome}, logo no início dessa nova jornada, precisa comprar um novo taco de golfe...`);
console.log("")
console.log("Sua principal dificuldade é descobrir qual o melhor taco para enfrentar as lendas.");
console.log("Happy, andando pelas ruas de Los Angeles dias antes do campeonato, encontra uma loja especializada.");
console.log("")
console.log("Uma loja sombria, repleta de tacos de golfe raros e artefatos misteriosos.");
console.log("Com o dinheiro que Gilmore ganhou, ele vai direto ao atendente, que lhe oferece o lendário TourFlex 311 da RUDER. O taco custa 360 moedas.");
console.log("")

console.log("Ao fundo da loja, uma sombra se move silenciosamente...");

let lojaArmadilha = true;

if (lojaArmadilha) {
  console.log("\n🚨 CUIDADO! PERIGO DETECTADO!");
  console.log("Dois homens surgem do lado de fora com tacos de ferro, prontos para atacar.");
  console.log(`${nome} reage rápido, acerta um soco, mas acaba escorregando e caindo no chão.`);
  vida -= 10;
  console.log("🩸 Gilmore sofre a queda e perde 10 de vida.");
}

console.log("")
console.log("A loja fica em silêncio.");
console.log("Ferido, Happy apenas se levanta, encara o vendedor, pega o taco... e vai embora.");
console.log("")

// CONST — NOVA ARMA
const NOME_ARMA2 = "TourFlex 311 RUDER";
const DANO_BASE2 = 180;

// COMPRA DO TACO
let valorTacoNovo = 360;

if (ouro >= valorTacoNovo) {
  console.log("💰 Saldo inicial:", ouro);
  console.log(`🛒 ${NOME_ARMA2} comprado com sucesso!`);
  ouro -= valorTacoNovo;
  console.log("💸 Saldo final:", ouro);
}

let diferenca = valorTacoNovo - ouro;

console.log("")
console.log("========================================");
console.log(`💼 Com ${ouro} moedas restantes, ${nome} se inscreve no Duelo dos Deuses.`);
console.log("⚔️ Seu primeiro oponente é o temido Barão SwingBlade.");
console.log("A batalha começa...");
console.log("");
console.log("========================================");
console.log("📃 CAPÍTULO 2 — A BATALHA");
console.log("========================================");

console.log("")
console.log(`${nome}, empunhando seu ${NOME_ARMA2}, chega ao local do desafio.`)
console.log(`ele prepara seu taco e joga a bolinha com toda força, fazendo com que a bolinha chegue a 3 metros`)
console.log(`Happy consegue quebrar seu taco de golf, e sai correndo para seu ponto para comprar outro taco.`)

console.log("")
let valorTacoNovo2 = 100

if (ouro >= valorTacoNovo2) {
  console.log("saldo inicial", ouro);
  console.log("Oba, taco comprada com sucesso");
  ouro -= valorTacoNovo2;
  console.log("Saldo final", ouro);
} else {
  let diferenca = valorTacoNovo2 - ouro;
  console.log(
    `Oie pobrinho, sem saldo HA HA! falta ${diferenca} para comprar a espada`
  );
}

console.log("")
console.log(`a próxima tacada é do boss! e ele acerta bem em cheio a bolinha de happy, que consequentemente entra no buraco certinho!`)
console.log(`ESTÁ 1 x 0 para gilmore, fazendo com que ele fique na frente do SwingBlade!`)
console.log(`a história se repete, e swingblade é eliminado por gilmore após em um ataque de raiva agredir seu ajudante, e triste, sai correndo do campo.`)
console.log("")
console.log(`========================================`)
console.log("📃 CAPÍTULO 3 — A SEMIFINAL");
console.log("========================================");
console.log("")

const NOME_OPONENTE3 = "Hazel"
const DANO_OPONENTE3 = 50
const XP_GANHA_3 = 300
let bolaIncandescente = true
vida -= DANO_OPONENTE3

console.log(`para esse penúltimo jogo, happy com seu novo taco batalhará contra Hazel.`)
console.log(`Gilmore sofre com calor e perde ${DANO_OPONENTE3} de vida. vida atual ${vida}`)
console.log(`furioso, ele revida com uma bola certeira no buraco, mas tudo dependerá de seu nível!`)
console.log("")

let forcaDoAtaque = DANO_BASE2 + nivel
let resultado;

if (forcaDoAtaque >= 250) {
  resultado = "esmagadora";
  xp += XP_GANHA_3 + 100;
} else if (forcaDoAtaque >= 180) {
  resultado = "complicado";
  xp +=XP_GANHA_3;
} else {
  resultado = "beeem dificil"
  vida -= 50;
  xp += XP_GANHA_3
}

console.log(`com o ataque simplesmente Happy HUMILH
  A o ${NOME_OPONENTE3} com o resultado sendo ${resultado}`)
console.log(`Happy ganha ${XP_GANHA_3} nessa batalha, esperando para ser chamado para o proximo oponente!`)

console.log("")
console.log("========================================")
console.log("CAMPEÃO DA SEMI! ⭐")
console.log("========================================")
console.log("")

console.log(`Com a semi nas costas, agora ele espera a final!`)
console.log(`Gilmore ganhou a maior parte dos campeonatos, e agora está indo para a fase final para ganhar 1000 moedas de ouro.`)
console.log(`Derrotados:
  Tiger Woods;
  Equipe MAXI;
  SwingBlade;
  Hazel`)
  console.log("continua...")

  console.log("")
  console.log("=====================================")
  console.log("CAPITULO 4 - A MASMORRA")
  console.log("=====================================")
  console.log("")

let inventario = [
  "Taco Touflex 311 RUDER",
  "Bola de golfe mítica",
  "Poção de vida menor",
];

console.log(`inventário de ${nome} ao entrar na masmorra: ${inventario.join(", ")}.`);
console.log("")
console.log(`${nome} entra na masmorra para lutar sua final.`)
console.log("achando que estavas sós, uma equipe de goblins entram na masmorra")

let inimigos = ["Goblin Aroldo", "Goblin Malférico", "Goblin Beraldo"]
let danoTotalInimigos = 0

console.log(`Happy em confronto com ${inimigos.length}, sendo eles ${inimigos.join(", ")}`)

for (let i = 0; i < inimigos.length; i++) {
  let danoDoInimigo = Math.floor(Math.random() * 20) + 1;
  danoTotalInimigos += danoDoInimigo;
  console.log(`${nome} usa seu taco e derrota o ${inimigos[i]}! Mas sofre ${danoDoInimigo} de dano.`)
}

vida -= danoTotalInimigos;
console.log("")
console.log(`Happy consegue derrotar todos, mas sofre ${danoTotalInimigos} tendo como resto ${vida} total!`)

console.log("O boss final foi derrotado por gilmore.")
console.log("Happy passa para a casa após todos os boss serem derrotados, e agora pode ficar com mais 1000 de ouro no teu saldo!")

ouro += 1000

console.log(`${nome} ganhou 1000 de ouro, resultando agora com ${ouro}!`)
console.log(`FIM!`)