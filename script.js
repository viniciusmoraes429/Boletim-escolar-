document.getElementById('gerarBoletim').addEventListener('click', gerarBoletim);

function gerarBoletim() {
    const alunos = [
        { nome: "João", notas: [3, 7, 5, 10] },
        { nome: "Maria", notas: [8, 6, 7, 9] },
        { nome: "Pedro", notas: [10, 9, 9, 10] },
        { nome: "Ana", notas: [4, 5, 6, 3] }
    ];

    let resultadoHtml = '';

    for (let aluno of alunos) {
        const notas = aluno.notas;

        let soma = 0;
        for (let nota of notas) {
            soma += nota;
        }

        const media = (soma / notas.length).toFixed(1);
        const classificacao = classificarAluno(media);

        resultadoHtml += `<tr>
            <td>${aluno.nome}</td>
            <td>${notas[0]}</td>
            <td>${notas[1]}</td>
            <td>${notas[2]}</td>
            <td>${notas[3]}</td>
            <td>${media}</td>
            <td class="${classificacao.toLowerCase()}">${classificacao}</td>
        </tr>`;
    }

    document.getElementById('resultado').innerHTML = resultadoHtml;
}

function classificarAluno(media) {
    if (media >= 9) {
        return 'Excelente';
    } else if (media >= 7) {
        return 'Aprovado';
    } else {
        return 'Reprovado';
    }
}