//valores base
let forcaBase = 10
let agilidadeBase = 12
let defesaBase = 8

//Bonus / Penalidades
let bonusEspada = 5
let bonusArmadura = 2
let penalidadEscudo = 4

//calculo dos atributos finais para batalha
let forcaTotal = forcaBase + bonusEspada
let defesaTotal = defesaBase + bonusArmadura
let agilidadeTotal = agilidadeBase -penalidadEscudo

//Exibindo os resultados no console
console.log(`⚔️ Força Total: ${forcaTotal}`)
console.log(`🛡️ Defesa Total: ${defesaTotal}`)
console.log(`🏃 Agilidade Total: ${agilidadeTotal}`)

