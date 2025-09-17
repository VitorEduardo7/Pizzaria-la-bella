// Função para buscar funcionários do localStorage
function getFuncionarios() {
  const dados = localStorage.getItem("funcionarios");
  return dados ? JSON.parse(dados) : [];
}

// Função para salvar no localStorage
function salvarFuncionarios(funcionarios) {
  localStorage.setItem("funcionarios", JSON.stringify(funcionarios));
}

// Renderiza a tabela
function renderTabela() {
  const corpo = document.getElementById("corpoTabela");
  const funcionarios = getFuncionarios();
  corpo.innerHTML = "";

  funcionarios.forEach((func, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${func.nome}</td>
      <td>${func.cargo}</td>
      <td>${func.telefone}</td>
      <td>${func.turno}</td>
    `;
    corpo.appendChild(tr);
  });
}

// Evento de envio do formulário
document.getElementById("formFuncionario").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const cargo = document.getElementById("cargo").value;
  const telefone = document.getElementById("telefone").value;
  const turno = document.getElementById("turno").value;

  const novoFuncionario = { nome, cargo, telefone, turno };

  const funcionarios = getFuncionarios();
  funcionarios.push(novoFuncionario);
  salvarFuncionarios(funcionarios);
  renderTabela();

  this.reset();
});

renderTabela();
