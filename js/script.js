"use strict";

function setupCategoryDropdown() {
  const navigation = document.querySelector(".cabecalho .generos");
  if (!navigation) return;

  const dropdown = document.createElement("div");
  dropdown.className = "menu-dropdown menu-dropdown-inicializado";

  const toggle = document.createElement("button");
  toggle.className = "menu-dropdown-toggle";
  toggle.type = "button";
  toggle.textContent = "Categorias";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "menu-categorias");

  navigation.id = "menu-categorias";
  navigation.parentNode.insertBefore(dropdown, navigation);
  dropdown.append(toggle, navigation);

  function closeDropdown() {
    dropdown.classList.remove("menu-aberto");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("menu-aberto");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeDropdown();
  });

  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) closeDropdown();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dropdown.classList.contains("menu-aberto")) {
      closeDropdown();
      toggle.focus();
    }
  });
}

function setupThemeToggle() {
  const toggle = document.querySelector(".cabecalho .tema-toggle");
  if (!toggle) return;

  function applyTheme(isDark) {
    document.body.classList.toggle("tema-escuro", isDark);
    toggle.textContent = isDark ? "🌙 Tema escuro" : "☀️ Tema claro";
    toggle.setAttribute("aria-label", isDark ? "Tema atual: escuro" : "Tema atual: claro");
    toggle.setAttribute("aria-pressed", String(isDark));
  }

  let isDark = false;
  try {
    isDark = localStorage.getItem("shoptech-tema") === "escuro";
  } catch (error) {
    if (!(error instanceof DOMException) || error.name !== "SecurityError") throw error;
    console.warn("A preferência de tema não pode ser lida neste contexto.");
  }
  applyTheme(isDark);

  toggle.addEventListener("click", () => {
    isDark = !isDark;
    applyTheme(isDark);

    try {
      localStorage.setItem("shoptech-tema", isDark ? "escuro" : "claro");
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "SecurityError") throw error;
      console.warn("A preferência de tema não pode ser salva neste contexto.");
    }
  });
}

function clearFieldError(form, field) {
  const errorId = field.dataset.errorId;
  if (!errorId) return;

  const error = form.querySelector(`#${errorId}`);
  if (error) error.remove();

  form.querySelectorAll("[data-error-id]").forEach((relatedField) => {
    if (relatedField.dataset.errorId !== errorId) return;
    relatedField.classList.remove("campo-invalido");
    relatedField.removeAttribute("aria-invalid");
    relatedField.removeAttribute("data-error-id");

    const describedBy = (relatedField.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (describedBy.length) {
      relatedField.setAttribute("aria-describedby", describedBy.join(" "));
    } else {
      relatedField.removeAttribute("aria-describedby");
    }
  });
}

function clearFormFeedback(form) {
  form.querySelectorAll(".mensagem-campo").forEach((message) => message.remove());
  form.querySelectorAll("[data-error-id]").forEach((field) => {
    const errorId = field.dataset.errorId;
    field.classList.remove("campo-invalido");
    field.removeAttribute("aria-invalid");
    field.removeAttribute("data-error-id");

    const describedBy = (field.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (describedBy.length) {
      field.setAttribute("aria-describedby", describedBy.join(" "));
    } else {
      field.removeAttribute("aria-describedby");
    }
  });

  const status = form.querySelector(".mensagem-formulario");
  if (status) status.remove();
}

function showFieldError(form, field, message, relatedFields = [field]) {
  const errorId = `erro-${field.id || field.name || "campo"}-${Date.now()}`;
  const error = document.createElement("span");
  error.className = "mensagem-campo";
  error.id = errorId;
  error.textContent = message;

  relatedFields.forEach((relatedField) => {
    relatedField.classList.add("campo-invalido");
    relatedField.setAttribute("aria-invalid", "true");
    relatedField.dataset.errorId = errorId;
    relatedField.setAttribute("aria-describedby", errorId);
  });

  const placement = field.type === "radio"
    ? field.closest('[role="radiogroup"], fieldset') || field.parentElement
    : field;
  placement.insertAdjacentElement("afterend", error);
}

function getValidationMessage(field) {
  if (field.validity.valueMissing) return "Preencha este campo.";
  if (field.validity.typeMismatch && field.type === "email") {
    return "Digite um e-mail válido.";
  }
  if (field.validity.patternMismatch) {
    return field.title || "Confira o formato informado.";
  }
  if (field.validity.tooShort) {
    return `Digite pelo menos ${field.minLength} caracteres.`;
  }
  if (field.validity.tooLong) {
    return `Digite no máximo ${field.maxLength} caracteres.`;
  }
  if (field.validity.rangeUnderflow) return `O valor mínimo é ${field.min}.`;
  if (field.validity.rangeOverflow) return `O valor máximo é ${field.max}.`;
  return "Confira o valor informado.";
}

function validateForm(form) {
  const fields = Array.from(form.querySelectorAll("input, select, textarea"))
    .filter((field) => !["button", "submit", "reset", "hidden"].includes(field.type));

  fields.forEach((field) => {
    if (!["password", "checkbox", "radio"].includes(field.type)) {
      field.value = field.value.trim();
    }
  });

  const invalidFields = [];
  const checkedRadioGroups = new Set();

  fields.forEach((field) => {
    if (field.type === "radio") {
      if (checkedRadioGroups.has(field.name)) return;
      checkedRadioGroups.add(field.name);

      const group = fields.filter(
        (candidate) => candidate.type === "radio" && candidate.name === field.name,
      );
      if (group.some((radio) => radio.required) && !group.some((radio) => radio.checked)) {
        invalidFields.push({
          field,
          relatedFields: group,
          message: "Selecione uma opção.",
        });
      }
      return;
    }

    let message = "";
    if (field.type === "email" && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
      message = "Digite um e-mail válido, incluindo @ e o domínio.";
    } else if (field.type === "password" && field.value.length < 8) {
      message = "A senha deve ter pelo menos 8 caracteres.";
    } else if (!field.validity.valid) {
      message = getValidationMessage(field);
    }

    if (field.hasAttribute("data-confirma-senha")) {
      const password = form.querySelector('input[type="password"]:not([data-confirma-senha])');
      if (password && field.value !== password.value) {
        message = "As senhas devem ser iguais.";
      }
    }

    if (message) invalidFields.push({ field, message });
  });

  invalidFields.forEach(({ field, message, relatedFields }) => {
    showFieldError(form, field, message, relatedFields);
  });

  return invalidFields.length === 0;
}

function showFormStatus(form, message, isSuccess) {
  let status = form.querySelector(".mensagem-formulario");
  if (!status) {
    status = document.createElement("p");
    status.className = "mensagem-formulario";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    form.append(status);
  }

  status.textContent = message;
  status.classList.toggle("mensagem-sucesso", isSuccess);
  status.classList.toggle("mensagem-erro", !isSuccess);
  status.classList.remove("animacao-feedback");
  void status.offsetWidth;
  status.classList.add("animacao-feedback");
}

function setupForm(form) {
  form.noValidate = true;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFormFeedback(form);

    if (!validateForm(form)) {
      showFormStatus(form, "Revise os campos destacados antes de continuar.", false);
      const firstInvalidField = form.querySelector(".campo-invalido");
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    showFormStatus(
      form,
      "Formulário validado. Esta demonstração não envia nem armazena os dados.",
      true,
    );
  });

  form.addEventListener("input", (event) => {
    if (event.target.matches("input, select, textarea")) {
      clearFieldError(form, event.target);
      form.querySelector(".mensagem-formulario")?.remove();
    }
  });

  form.addEventListener("change", (event) => {
    if (event.target.matches("input, select, textarea")) {
      clearFieldError(form, event.target);
      form.querySelector(".mensagem-formulario")?.remove();
    }
  });

  form.addEventListener("reset", (event) => {
    if (!window.confirm("Tem certeza de que deseja limpar este formulário?")) {
      event.preventDefault();
      return;
    }

    clearFormFeedback(form);
  });
}

setupCategoryDropdown();
document.querySelectorAll("form").forEach(setupForm);
setupThemeToggle();