document.getElementById('form-login').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    if (!senha) {
        alert("Digite sua senha.");
        return;
    }

    // Pega a lista de usuários cadastrados
    const usuarios = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];

    if (usuarios.length === 0) {
        alert("Nenhuma conta foi cadastrada ainda. Crie uma conta primeiro.");
        return;
    }

    // Busca usuário que tenha email e senha iguais
    const usuarioEncontrado = usuarios.find(user => user.email === email && user.senha === senha);

    if (usuarioEncontrado) {
        // Login bem sucedido
        window.location.href = "../html/dashboardTutor.html";
    } else {
        alert("E-mail ou senha incorretos.");
    }
});
