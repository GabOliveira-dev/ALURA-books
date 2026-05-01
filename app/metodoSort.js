const BTNordenarPorPreco = document .getElementById("btnOrdenarPorPreco")
BTNordenarPorPreco.addEventListener("click", ordenarLivrosPorPreco)

function ordenarLivrosPorPreco (){
    let livrosOrdenados = livros.sort ((a, b) => a.preco - b.preco)
    exibirMeusLivrosNaTela(livrosOrdenados)
}