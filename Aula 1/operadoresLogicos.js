let temChaveDeFerro = true
let temMapa = false
let nivel = 7
let vida = 45

// 1 . Caverna das sombras -> precisa da chave e do mapa.
let podeEntrarCaverna = temChaveDeFerro && temMapa
console.log(`Pode entrar na Caverna das Sombras? ${podeEntrarCaverna}`)

// 2 . Templo do dragão -> precisa de nível maior que 5 ou vida maior que 50.
let podeEntrarTemplo = nivel >= 5 || temChaveDeFerro
console.log(`Pode entrar no Templo do Dragão? ${podeEntrarTemplo}`)

// 3. Pode entrar no bosque da recuperação -> vida < 50 e NAO TEM MAPA
let podeEntrarBosque = vida < 50 && !temMapa
console.log(`Pode entrar no Bosque da Recuperação? ${podeEntrarBosque}`)
