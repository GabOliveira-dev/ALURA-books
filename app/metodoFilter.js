const BTNs = document.querySelectorAll(".btn")
BTNs.forEach (bnt => bnt.addEventListener("click", filtrarLivros))

function filtrarLivros() {
    const elementoBtn = document.getElementById(this.id);
    const categoria = elementoBtn.value;
    //debugger
    let livrosFiltrados = categoria === 'disponivel'
    ? livros.filter(livro => livro.quantidade > 0)
    : livros.filter(livro => livro.categoria === categoria);

    exibirMeusLivrosNaTela(livrosFiltrados);
    console.log(categoria)
    if (categoria === "disponivel") {
        const ValorTotal = calcularTotal(livrosFiltrados)
        exibirValorTotalDosLivrosDisponiveisNaTela (ValorTotal)
    }
};

function exibirValorTotalDosLivrosDisponiveisNaTela (ValorTotal){
    elementoComValorTotalDelivrosDisponiveis.innerHTML = `
    <div class="livros__disponiveis">
      <p>Todos os livros disponíveis por R$ <span id="valor">${ValorTotal}</span></p>
    </div>
    `
}