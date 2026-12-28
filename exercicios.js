let nome = "Marcos"
console.log(nome)
let idade = 31
console.log(idade)
if (idade >= 18) {
  console.log("maior")
} else {
   console.log("menor") 
}
   function dobro(numero) { console.log(numero * 2) }
   dobro(5)
   let notas = [5, 6, 7]
   console.log(notas[0])
   let produto = { nome: "mouse", preco: 50 }
console.log(produto.preco)
console.log(produto.nome)
let senha = "1234"
if (senha === "1234") {
  console.log("certa")
} else {
  console.log("errada")
}
let usuario = "marcos"
if (usuario === "marcos" && senha === "1234") {
  console.log("entrou")
} else {
  console.log("negado")
}
let dia = "sabado"
if (dia === "sabado" || dia === "domingo") {
  console.log("folga")
} else {
  console.log("trabalho")
}