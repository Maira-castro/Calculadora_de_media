
const form = document.getElementById("form-notas");
const resultado = document.getElementById("resultado");
const notaMinimaElemento = document.getElementById("nota-minima");
const listaMedias = document.getElementById("lista-medias");
const mensagemErro = document.getElementById("mensagem-erro");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nota1 = Number(document.getElementById("nota1").value);
    const nota2 = Number(document.getElementById("nota2").value);

    // Esconde mensagens anteriores
    mensagemErro.hidden = true;
    resultado.hidden = true;

    // Verifica se as notas estão entre 0 e 10
    if (
        !Number.isFinite(nota1) ||
        !Number.isFinite(nota2) ||
        nota1 < 0 || nota1 > 10 ||
        nota2 < 0 || nota2 > 10
    ) {
        mensagemErro.textContent = "Digite notas entre 0 e 10.";
        mensagemErro.hidden = false;
        return;
    }

    // Calcula a nota necessária para alcançar média 6
    const notaMinima = Math.max(0, 18 - (nota1 + nota2));

    // Mostra a nota mínima
    notaMinimaElemento.textContent = notaMinima.toFixed(2);

    // Limpa os resultados anteriores
    listaMedias.innerHTML = "";

    if (notaMinima > 10) {
        listaMedias.innerHTML = `
            <div class="alert alert-warning">
                Não é possível alcançar média 6
                com as notas restantes.
            </div>
        `;
    } else {
        // Começa pela primeira nota inteira suficiente
        const primeiraNota = Math.ceil(notaMinima - 0.000000001);

        for (let nota3 = primeiraNota; nota3 <= 10; nota3++) {

            // Calcula a média final
            const media = (nota1 + nota2 + nota3) / 3;

            // Adiciona a possibilidade na tela
            listaMedias.innerHTML += `
                <div class="media-item">
                    <span>Se tirar <strong>${nota3}</strong></span>
                    <strong>Média: ${media.toFixed(2)}</strong>
                </div>
            `;
        }
    }

    // Exibe os resultados
    resultado.hidden = false;
});
