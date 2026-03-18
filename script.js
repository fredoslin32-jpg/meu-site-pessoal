// 1. Selecionamos o formulário no HTML
const formulario = document.querySelector('form');

// 2. Ouvimos o evento de "submit" (enviar)
formulario.addEventListener('submit', function(event) {
    
    // 3. Impedimos o comportamento padrão (recarregar a página)
    // Isso é ser dinâmico: a página não pisca, o JS resolve tudo!
    event.preventDefault();

    // 4. Pegamos o valor do campo "nome"
    const nomeUsuario = document.getElementById('nome').value;

    // 5. Criamos uma lógica simples de validação
    if (nomeUsuario.trim() === "") {
        alert("Por favor, preencha seu nome.");
    } else {
        // 6. Sucesso! Mostramos uma mensagem personalizada
        alert(`Obrigado, ${nomeUsuario}! Sua mensagem foi enviada com sucesso. Ge entrará em contato em breve.`);
        
        // 7. Limpamos o formulário para uma nova entrada
        formulario.reset();
    }
});



// Selecionamos o botão de tema
const btnTema = document.getElementById('botao-tema');

// Ouvimos o clique no botão
btnTema.addEventListener('click', function() {
    // A função "toggle" adiciona a classe se ela não existe, e remove se ela existe
    document.body.classList.toggle('dark-mode');

    // Mudamos o texto do botão para combinar com o estado atual
    if (document.body.classList.contains('dark-mode')) {
        btnTema.textContent = "☀️ Modo Claro";
    } else {
        btnTema.textContent = "🌙 Modo Escuro";
    }
});