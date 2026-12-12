
const formulario = document.getElementById("form-tarefa");
const campoTarefa = document.getElementById("campo-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

const CHAVE_STORAGE = "minha-lista-tarefas";

let tarefas = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];


function salvarTarefas() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(tarefas));
}


function adicionarTarefa(texto) {

  const novaTarefa = {
    id: Date.now(),
    texto: texto.trim(),
    concluida: false
  };

 
  tarefas.push(novaTarefa);

  salvarTarefas();
  renderizarTarefas();
}


function alternarTarefa(id) {
 
  tarefas = tarefas.map(function (tarefa) {
    if (tarefa.id === id) {
      return { id: tarefa.id, texto: tarefa.texto, concluida: !tarefa.concluida };
    }
    return tarefa;
  });


  salvarTarefas();
  renderizarTarefas();
}


function removerTarefa(id) {

  tarefas = tarefas.filter(function (tarefa) {
    return tarefa.id !== id;
  });


  salvarTarefas();
  renderizarTarefas();
}


function renderizarTarefas() {

  listaTarefas.innerHTML = "";

  
  if (tarefas.length === 0) {
    const vazio = document.createElement("li");
    vazio.textContent = "Nenhuma tarefa cadastrada.";
    vazio.classList.add("vazio");
    listaTarefas.appendChild(vazio);
    return;
  }

 
  tarefas.forEach(function (tarefa) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", function () {
      alternarTarefa(tarefa.id);
    });

    const span = document.createElement("span");
    span.textContent = tarefa.texto;
    if (tarefa.concluida) {
      span.classList.add("concluida");
    }

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Excluir";
    botaoRemover.addEventListener("click", function () {
      removerTarefa(tarefa.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(botaoRemover);
    listaTarefas.appendChild(li);
  });
}


formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); 

  const texto = campoTarefa.value.trim();
  if (texto === "") {
    return;
  }

  adicionarTarefa(texto);
  campoTarefa.value = "";
  campoTarefa.focus();
});


renderizarTarefas();