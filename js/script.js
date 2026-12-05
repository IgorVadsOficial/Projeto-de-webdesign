const botaoMenu = document.querySelector(".menu-dropdown-toggle");
const menu = document.querySelector(".generos");

// Abre e fecha o menu pela troca de classe.
if (botaoMenu && menu) {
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

const formularios = document.querySelectorAll("form");

formularios.forEach(function (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    limparErros(formulario);

    const campos = formulario.querySelectorAll("input, select, textarea");
    let valido = true;

    campos.forEach(function (campo) {
      const valor = campo.value.trim();
      let mensagem = "";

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

        if (senha && valor !== senha.value) {
          mensagem = "As senhas devem ser iguais.";
        }
      } else if (campo.minLength > 0 && valor !== "" && valor.length < campo.minLength) {
        mensagem = "Digite pelo menos " + campo.minLength + " caracteres.";
      }

      if (mensagem !== "") {
        mostrarErro(campo, mensagem);
        valido = false;
      }
    });

    if (valido) {
      mostrarMensagem(formulario, "Formulário válido.", true);
    } else {
      mostrarMensagem(formulario, "Revise os campos destacados.", false);
    }
  });

  formulario.addEventListener("reset", function (evento) {
    if (!confirm("Deseja limpar todos os campos?")) {
      evento.preventDefault();
    }
  });
});

function limparErros(formulario) {
  formulario.querySelectorAll(".mensagem-campo, .mensagem-formulario").forEach(function (mensagem) {
    mensagem.remove();
  });

  formulario.querySelectorAll(".campo-invalido").forEach(function (campo) {
    campo.classList.remove("campo-invalido");
  });
}

function mostrarErro(campo, texto) {
  campo.classList.add("campo-invalido");
  campo.classList.add("animacao-feedback");

  const mensagem = document.createElement("p");
  mensagem.classList.add("mensagem-campo", "animacao-feedback");
  mensagem.textContent = texto;
  campo.insertAdjacentElement("afterend", mensagem);
}

function mostrarMensagem(formulario, texto, sucesso) {
  const mensagem = document.createElement("p");
  mensagem.classList.add("mensagem-formulario", "animacao-feedback");

  if (sucesso) {
    mensagem.classList.add("mensagem-sucesso");
  } else {
    mensagem.classList.add("mensagem-erro");
  }

  mensagem.textContent = texto;
  formulario.append(mensagem);
}
