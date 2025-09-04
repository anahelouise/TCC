function mostrarUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];

    if (usuarios.length === 0) {
        console.log("Nenhum usuário cadastrado.");
        return;
    }

    usuarios.forEach((user, index) => {
        console.log(`Usuário ${index + 1}:`);
        console.log(`Nome: ${user.nome}`);
        console.log(`E-mail: ${user.email}`);
        console.log(`Senha: ${user.senha}`); // cuidado com senha em produção!
        console.log('---------------------');
    });
}

// Chame essa função quando quiser visualizar, por exemplo:
mostrarUsuarios();
