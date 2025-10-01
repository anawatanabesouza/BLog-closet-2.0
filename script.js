// Função para alternar a visibilidade da barra de pesquisa
document.addEventListener('DOMContentLoaded', function() {
    const searchButton = document.getElementById('toggle-search');
    const searchBar = document.getElementById('search-bar');

    searchButton.addEventListener('click', function() {
        // Verifica o estado atual da barra
        if (searchBar.style.display === 'none' || searchBar.style.display === '') {
            // Mostra a barra e muda o texto do botão
            searchBar.style.display = 'block';
            searchButton.textContent = '❌ Fechar';
            searchBar.focus(); // Coloca o foco na barra para digitar
        } else {
            // Esconde a barra e reverte o texto do botão
            searchBar.style.display = 'none';
            searchButton.textContent = '🔍 Buscar';
            searchBar.value = ''; // Limpa o texto ao fechar
        }
    });

    // Você pode adicionar mais funções JS aqui, como:
    // 1. Um carrossel de posts no destaque
    // 2. Um filtro de posts por categoria
    // 3. Validação de formulários (se adicionar um formulário de contato/newsletter)
});