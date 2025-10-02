alert ('bem vindo');

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formPagamento");
  const lista = document.getElementById("pagamentos");

  // Carregar dados do LocalStorage ao iniciar
  let pagamentos = JSON.parse(localStorage.getItem("pagamentos")) || [];

  // Função para exibir pagamentos na tela
  function renderPagamentos() {
    lista.innerHTML = ""; // limpa lista
    pagamentos.forEach((p, index) => {
      const li = document.createElement("li");
      li.textContent = `Cliente: ${p.nome} | Data: ${p.dataPagamento} | Exercício: ${p.exercicios}`;

      // Botão de excluir
      const btnExcluir = document.createElement("button");
      btnExcluir.textContent = "Excluir";
      btnExcluir.style.marginLeft = "10px";
      btnExcluir.style.background = "red";
      btnExcluir.style.color = "white";
      btnExcluir.style.border = "none";
      btnExcluir.style.padding = "5px 10px";
      btnExcluir.style.borderRadius = "4px";
      btnExcluir.style.cursor = "pointer";

      btnExcluir.addEventListener("click", () => {
        pagamentos.splice(index, 1); // remove do array
        localStorage.setItem("pagamentos", JSON.stringify(pagamentos)); // salva
        renderPagamentos(); // atualiza lista
      });

      li.appendChild(btnExcluir);
      lista.appendChild(li);
    });
  }

  // Exibir os já salvos
  renderPagamentos();

  // Capturar envio do formulário
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Pegar valores
    const nome = document.getElementById("nome").value;
    const dataPagamento = document.getElementById("datapagamento").value;
    const exercicios = document.getElementById("exercicios").value;

    // Criar objeto de pagamento
    const novoPagamento = { nome, dataPagamento, exercicios };
   
    // Salvar no array
    pagamentos.push(novoPagamento);

    // Atualizar LocalStorage
    localStorage.setItem("pagamentos", JSON.stringify(pagamentos));

    // Atualizar tela
    renderPagamentos();

    // Limpar formulário
    form.reset();
 });
});