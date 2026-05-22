// ============================================
// SCRIPT PRINCIPAL DO PORTFÓLIO
// ============================================

// Aguarda o carregamento completo do DOM antes de executar o código
document.addEventListener("DOMContentLoaded", () => {

  // --------- MENU MOBILE (HAMBÚRGUER) ---------

  // Seleciona o botão do menu e a lista de links
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  // Ao clicar no botão, alterna a classe "open" que exibe o menu no mobile
  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  // Fecha o menu automaticamente ao clicar em algum link (mobile)
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });

  // --------- FORMULÁRIO DE CONTATO ---------

  // Seleciona o formulário
  const form = document.getElementById("form-contato");

  // Adiciona um listener para o evento de envio
  form.addEventListener("submit", (e) => {
    // Impede o comportamento padrão (recarregar a página)
    e.preventDefault();

    // Captura os valores digitados pelo usuário
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // Monta uma URL "mailto:" com os dados preenchidos
    const assunto = encodeURIComponent(`Contato de ${nome}`);
    const corpo = encodeURIComponent(
      `Nome: ${nome}\nEmail: ${email}\n\nMensagem:\n${mensagem}`
    );

    // Abre o cliente de email padrão do usuário com tudo preenchido
    window.location.href =
      `mailto:pedro.gerotti@email.com?subject=${assunto}&body=${corpo}`;

    // Limpa o formulário após o envio
    form.reset();
  });

});
