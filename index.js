// console.log(`Paysandu, o melhor!`)

// let steveRogers = 'Capitão América'
// var tonyStark = "Homen de Ferro"
// console.log("Super-heróis da Marvel: " + steveRogers + " " + tonyStark)

// let pagamento = 1500.50
// var conta = 2356
// console.log("Fazer pagamento de " + pagamento + " Na conta " + conta)

// var nome = "Príncipe T'Challa"
// console.log("Meu nome é: " + nome)

// nome = "Black Panther"
// console.log("Meu nome é: " + nome)

// nome = "Príncipe T'Challa"
// console.log("Meu nome é: " + nome)

// nome = "Black Panther"
// console.log("Meu nome é: " + nome)

// var nome

// if(true){
//     var hulk = 'Eric Bana'
//     console.log(hulk)
// }
// console.log(hulk)

// let hulk = 'Eric Bana'
// let hulk = 'Mark Ruffalo'
// console.log(hulk)

// if(true){
//     let hulk = 'Eric Bana'
//     console.log(hulk)
// }
// console.log(hulk)

// let idade = 80 //number
// let nome = "Steve Rogers" //string
// let capitao = {nome: "Steve Rogers", idade: 80} //objeto
// console.log('NOme do personagem: ' + capitao.nome + " idade " + capitao["idade"])

// function calcularPotencia(base, expoente){
//     return base ** expoente
// }

// let resultado = calcularPotencia(2,3)
// console.log('resultado: ' + resultado)

// let calcularPotencia = new Function("base, expoente", "return base**expoente")
// let resultado = calcularPotencia(2, 2)
// console.log("resultado: " + resultado)

// const personagem = {
//     apelido: "Capitão América",
//     nome: "Steve Rogers",
//     habilidades: "Força e velocidade",
//     descricao: function() {
//         return "Nome: " + this.nome + "\nApelido: " + this.apelido + "\nPoderes: " + this.habilidades
//     }
// }

// console.log(personagem.descricao())

// // função anônima
// let soma = function(valor1, valor2) {
//     return valor1+valor2
// }

// console.log("Valor da soma: "+soma(3,5))

// setinha demonstra que é função
// let soma = (valor1, valor2) =>{
//     return valor1+valor2
// }

// // Se for uma única instrução
// soma = (valor1, valor2) => valor1+valor2

// console.log("Valor da soma: "+soma(3,5))

// Cria objeto tipo Mapa
// let estrutura = new Map()
// estrutura.set(1,'12') // Adiciona chave,valor no Mapa
// estrutura.set('funcao', function() { // Adiciona chave='funcao',valor=function() no Mapa
//     return 'função anonima dentro do mapa'
// })

// console.log(estrutura.get(1)) // Busca valor da chave=1
// console.log(estrutura.get('funcao')())

// let estrutura = new Map()
// estrutura.set(1, '120')
// estrutura.set(2, '120')

// console.log("Tamanho da estrutura: " + estrutura.size) //size=len
// console.log(estrutura.keys()) 
// console.log(estrutura.values())

// Set conjunto de valores únicos, sem ordem definida
// let estrutura = new Set()
// estrutura.add(1)
// estrutura.add(function(){
//     return 'funcao dentro do set'
// })

// estrutura.add(1) //lembrando, só valores unicos
// console.log(estrutura.size)

let estrutura = new Array()
estrutura.push(1)
estrutura.push(12)
estrutura.push(13)
estrutura.push(14)
estrutura.push(15)
estrutura.push(16)
estrutura.push(17)
estrutura.push(18)
estrutura.push(19)
estrutura.push(10)

console.log(estrutura[0])

estrutura.pop() //remove ultimo
console.log(estrutura)

estrutura.shift() //remove primeiro
console.log(estrutura)