
let numeros31 = [];
for (let i = 0; i < 5; i++) {
    numeros31[i] = Number(prompt("Ex 31 - Preencher e Exibir\nDigite o número para a posição " + i + ":"));
}
alert("Ex 31 - Números digitados: " + numeros31.join(", "));


let numeros32 = [];
let soma32 = 0;
for (let i = 0; i < 6; i++) {
    numeros32[i] = Number(prompt("Ex 32 - Soma dos Elementos\nDigite o número para a posição " + i + ":"));
    soma32 = soma32 + numeros32[i];
}
alert("Ex 32 - A soma de todos é: " + soma32);


let numeros33 = [];
for (let i = 0; i < 8; i++) {
    numeros33[i] = Number(prompt("Ex 33 - Filtrar Pares\nDigite o número para a posição " + i + ":"));
}
let pares33 = [];
for (let i = 0; i < 8; i++) {
    if (numeros33[i] % 2 === 0) {
        pares33.push(numeros33[i]);
    }
}
alert("Ex 33 - Os números pares são: " + pares33.join(", "));


let numeros34 = [];
for (let i = 0; i < 7; i++) {
    numeros34[i] = Number(prompt("Ex 34 - Achar o Maior\nDigite o número para a posição " + i + ":"));
}
let maior34 = numeros34[0];
for (let i = 1; i < 7; i++) {
    if (numeros34[i] > maior34) {
        maior34 = numeros34[i];
    }
}
alert("Ex 34 - O maior número é: " + maior34);


let notas35 = [];
let soma35 = 0;
for (let i = 0; i < 5; i++) {
    notas35[i] = Number(prompt("Ex 35 - Média da Turma\nDigite a nota do aluno " + (i + 1) + ":"));
    soma35 += notas35[i];
}
alert("Ex 35 - A média da turma é: " + (soma35 / 5).toFixed(1));


let numeros36 = [];
let contadorImpares36 = 0;
for (let i = 0; i < 10; i++) {
    numeros36[i] = Number(prompt("Ex 36 - Contar Ímpares\nDigite o número para a posição " + i + ":"));
}
for (let i = 0; i < 10; i++) {
    if (numeros36[i] % 2 !== 0) {
        contadorImpares36++;
    }
}
alert("Ex 36 - Quantidade de ímpares: " + contadorImpares36);


let numeros37 = [];
for (let i = 0; i < 10; i++) {
    numeros37[i] = Number(prompt("Ex 37 - Localizar Número\nDigite o número para a posição " + i + ":"));
}
let busca37 = Number(prompt("Ex 37 - Qual número deseja procurar no vetor?"));
let encontrado37 = numeros37.includes(busca37);
alert(encontrado37 ? "O número " + busca37 + " foi encontrado!" : "O número " + busca37 + " NÃO foi encontrado.");


let nomes38 = [];
for (let i = 0; i < 5; i++) {
    nomes38[i] = prompt("Ex 38 - Nomes com 'A'\nDigite o nome para a posição " + i + ":");
}
let nomesComA38 = nomes38.filter(nome => nome.charAt(0).toUpperCase() === "A");
alert("Ex 38 - Nomes que começam com A: " + nomesComA38.join(", "));


let numeros39 = [];
for (let i = 0; i < 6; i++) {
    numeros39[i] = Number(prompt("Ex 39 - Inverter Ordem\nDigite o número para a posição " + i + ":"));
}
let invertido39 = [...numeros39].reverse();
alert("Ex 39 - Vetor invertido: " + invertido39.join(", "));


let notas40 = [];
let aprovados40 = 0;
for (let i = 0; i < 8; i++) {
    notas40[i] = Number(prompt("Ex 40 - Contar Aprovados\nDigite a nota do aluno " + (i + 1) + ":"));
    if (notas40[i] >= 7) aprovados40++;
}
alert("Ex 40 - Alunos aprovados (nota >= 7): " + aprovados40);