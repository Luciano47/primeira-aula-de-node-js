// Primeira aula de Node.js
// Variaveis, funcoes, arrays e objetos - demonstracao.

const nome = "Luciano";
const idade = 30;
let linguagemFavorita = "JavaScript";

function saudar(pessoa) {
  return `Ola, ${pessoa}! Bem-vindo a primeira aula de Node.js.`;
}

function soma(a, b) {
  return a + b;
}

const linguagens = ["JavaScript", "Python", "PHP", "Java", "C++"];

const aluno = {
  nome: nome,
  idade: idade,
  curso: "Node.js",
  ativo: true,
};

console.log("=== Primeira aula de Node.js ===");
console.log(saudar(nome));
console.log(`Idade: ${idade} | Linguagem favorita: ${linguagemFavorita}`);
console.log(`Soma de 7 + 5 = ${soma(7, 5)}`);

console.log("\nLinguagens que estudo:");
linguagens.forEach((linguagem, indice) => {
  console.log(`  ${indice + 1}. ${linguagem}`);
});

const maiusculas = linguagens.map((l) => l.toUpperCase());
console.log("\nEm maiusculas:", maiusculas.join(", "));

console.log("\nObjeto aluno:");
console.log(aluno);
console.log(`Aluno ativo? ${aluno.ativo ? "sim" : "nao"}`);

// Teste simples
const ok =
  soma(7, 5) === 12 &&
  linguagens.length === 5 &&
  aluno.curso === "Node.js" &&
  saudar("Ana").includes("Ana");
console.log(ok ? "\nTESTE OK" : "\nTESTE FALHOU");
if (!ok) process.exit(1);
