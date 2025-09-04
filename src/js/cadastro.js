document.getElementById('form-cadastro').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const confirmEmail = document.getElementById('confirm-email').value.trim();
    const senha = document.getElementById('senha').value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const senhaRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    if (nome.length < 3) {
        alert("O nome deve ter pelo menos 3 caracteres.");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    if (email !== confirmEmail) {
        alert("Os e-mails não coincidem.");
        return;
    }

    if (!senhaRegex.test(senha)) {
        alert("A senha deve ter pelo menos 6 caracteres e conter letras e números.");
        return;
    }

    // Recupera a lista atual do localStorage ou cria uma vazia
    let usuarios = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];

    // Verifica se já existe usuário com o mesmo e-mail
    const existeEmail = usuarios.some(user => user.email === email);
    if (existeEmail) {
        alert("Este e-mail já está cadastrado.");
        return;
    }

    // Cria o novo usuário
    const novoUsuario = {
        nome: nome,
        email: email,
        senha: senha
    };

    // Adiciona à lista
    usuarios.push(novoUsuario);

    // Salva no localStorage
    localStorage.setItem("usuariosCadastrados", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");
    window.location.href = "../html/dashboardTutor.html";
});

