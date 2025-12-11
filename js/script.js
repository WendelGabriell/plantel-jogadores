let jogadores = JSON.parse(localStorage.getItem("jogadores")) || [];

function salvar() {
  localStorage.setItem("jogadores", JSON.stringify(jogadores));
}

function cadastrar() {
  const nome = document.getElementById("nomeJogador").value.trim();
  const numeroCamisa = document.getElementById("numeroCamisa").value.trim();

  if (nome === "" || numeroCamisa === "") {
    alert("Preencha todos os campos");
    return;
  }

  jogadores.push({ nome, numeroCamisa });
  salvar();

  document.getElementById("nomeJogador").value = "";
  document.getElementById("numeroCamisa").value = "";

  listar();
}

function listar() {
  const area = document.getElementById("lista");
  area.innerHTML = "";

  if (!jogadores || jogadores.length === 0) {
    area.innerHTML = "<p>Nenhum Jogador cadastrado.</p>";
    return;
  }

  jogadores.forEach((Jogador, i) => {
    const nomeEsc = String(Jogador.nome).replace(/</g, "&lt;");
    const numEsc = String(Jogador.numeroCamisa).replace(/</g, "&lt;");

    const p = document.createElement("p");
    p.innerHTML = `${i + 1}. ${nomeEsc} - N° camisa: ${numEsc}`;

    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Editar";
    btnEdit.onclick = () => abrirEditar(i);

    const btnDel = document.createElement("button");
    btnDel.textContent = "Excluir";
    btnDel.className = "delete";
    btnDel.onclick = () => abrirExcluir(i);

    p.appendChild(btnEdit);
    p.appendChild(btnDel);
    area.appendChild(p);
  });
}

let editIndex = null;
let deleteIndex = null;

function abrirEditar(i) {
  editIndex = i;
  document.getElementById("editNome").value = jogadores[i].nome;
  document.getElementById("editNumero").value = jogadores[i].numeroCamisa;
  document.getElementById("modal-editar").style.display = "flex";
}

function fecharEditar() {
  document.getElementById("modal-editar").style.display = "none";
}

function salvarEdicao() {
  const novoNome = document.getElementById("editNome").value.trim();
  const novoNumero = document.getElementById("editNumero").value.trim();
  if (novoNome === "" || novoNumero === "") {
    alert("Preencha os campos antes de salvar.");
    return;
  }
  jogadores[editIndex].nome = novoNome;
  jogadores[editIndex].numeroCamisa = novoNumero;
  salvar();
  listar();
  fecharEditar();
}

function abrirExcluir(i) {
  deleteIndex = i;
  document.getElementById("modal-excluir").style.display = "flex";
}

function fecharExcluir() {
  document.getElementById("modal-excluir").style.display = "none";
}

function confirmarExclusao() {
  if (deleteIndex === null) return;
  jogadores.splice(deleteIndex, 1);
  salvar();
  listar();
  fecharExcluir();
}

window.cadastrar = cadastrar;
window.listar = listar;
window.salvarEdicao = salvarEdicao;
window.fecharEditar = fecharEditar;
window.abrirExcluir = abrirExcluir;
window.fecharExcluir = fecharExcluir;
window.confirmarExclusao = confirmarExclusao;
window.abrirEditar = abrirEditar;

document.addEventListener("DOMContentLoaded", listar);
