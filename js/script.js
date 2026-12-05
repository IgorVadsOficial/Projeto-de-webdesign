// Seleciona o botão do menu e a lista de links.
const botaoMenu = document.querySelector(".menu_sanduiche");
const menu = document.querySelector(".generos");

// Só adiciona os eventos se os dois elementos existirem na página.
if (botaoMenu && menu) {
  // Abre ou fecha o menu e atualiza o símbolo do botão.
  botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");

    if (menu.classList.contains("aberto")) {
      botaoMenu.textContent = "✕";
    } else {
      botaoMenu.textContent = "☰";
    }
  });

  // Fecha o menu quando o clique acontece fora dele.
  document.addEventListener("click", function (evento) {
    if (evento.target !== botaoMenu && !menu.contains(evento.target)) {
      menu.classList.remove("aberto");
      botaoMenu.textContent = "☰";
    }
  });
}

// Seleciona todos os formulários da página para validar seu envio.
const formularios = document.querySelectorAll("form");

formularios.forEach(function (formulario) {
  formulario.addEventListener("submit", function (evento) {
    // Impede o envio enquanto a validação é feita pelo JavaScript.
    evento.preventDefault();
    limparErros(formulario);

    // Prepara os campos e considera o formulário válido até encontrar um erro.
    const campos = formulario.querySelectorAll("input, select, textarea");
    let valido = true;

    campos.forEach(function (campo) {
      // Remove espaços no início e no fim antes de verificar o valor.
      const valor = campo.value.trim();
      let mensagem = "";

      // Verifica campos obrigatórios, nome, e-mail, senha e confirmação.
      if (campo.required && valor === "") {
        mensagem = "Preencha este campo.";
      } else if (campo.id === "nome" && valor.length < 3) {
        mensagem = "Digite pelo menos 3 caracteres.";
      } else if (campo.type === "email" && !valor.includes("@")) {
        mensagem = "Digite um e-mail válido.";
      } else if (campo.type === "password" && valor.length < 8) {
        mensagem = "A senha deve ter pelo menos 8 caracteres.";
      } else if (campo.dataset.confirmaSenha !== undefined) {
        const senha = formulario.querySelector("#pwd");

        // Compara a confirmação com o campo de senha.
        if (senha && valor !== senha.value) {
          mensagem = "As senhas devem ser iguais.";
        }
      } else if (campo.minLength > 0 && valor !== "" && valor.length < campo.minLength) {
        mensagem = "Digite pelo menos " + campo.minLength + " caracteres.";
      }

      // Exibe o erro do campo e marca o formulário como inválido.
      if (mensagem !== "") {
        mostrarErro(campo, mensagem);
        valido = false;
      }
    });

    // Mostra o resultado da validação.
    if (valido) {
      mostrarMensagem(formulario, "Formulário válido.", true);
    } else {
      mostrarMensagem(formulario, "Revise os campos destacados.", false);
    }
  });

  // Pergunta antes de limpar os campos e cancela a ação se necessário.
  formulario.addEventListener("reset", function (evento) {
    if (!confirm("Deseja limpar todos os campos?")) {
      evento.preventDefault();
    }
  });
});

// Remove mensagens e destaques de uma validação anterior.
function limparErros(formulario) {
  formulario.querySelectorAll(".mensagem-campo, .mensagem-formulario").forEach(function (mensagem) {
    mensagem.remove();
  });

  formulario.querySelectorAll(".campo-invalido").forEach(function (campo) {
    campo.classList.remove("campo-invalido");
  });
}

// Destaca um campo inválido e coloca a mensagem logo depois dele.
function mostrarErro(campo, texto) {
  campo.classList.add("campo-invalido");
  campo.classList.add("animacao-feedback");

  const mensagem = document.createElement("p");
  mensagem.classList.add("mensagem-campo", "animacao-feedback");
  mensagem.textContent = texto;
  campo.insertAdjacentElement("afterend", mensagem);
}

// Cria uma mensagem geral informando se o formulário foi válido ou não.
function mostrarMensagem(formulario, texto, sucesso) {
  const mensagem = document.createElement("p");
  mensagem.classList.add("mensagem-formulario", "animacao-feedback");

  // Escolhe a classe visual correspondente ao resultado.
  if (sucesso) {
    mensagem.classList.add("mensagem-sucesso");
  } else {
    mensagem.classList.add("mensagem-erro");
  }

  mensagem.textContent = texto;
  formulario.append(mensagem);
}
