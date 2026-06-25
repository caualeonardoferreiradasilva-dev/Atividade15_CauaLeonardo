let precoP= Number (prompt("Digite o preço de custo do produto: "));
let lucro= Number (prompt("Digite a margem de lucro desejada: "));
let precoV= precoP *(1+lucro/100)
alert(`O preço de venda é: R$${precoV},00`)