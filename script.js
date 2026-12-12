// ===== 1. Referências do DOM =====
const formulario = document.getElementById("form-tarefa");
const campoTarefa = document.getElementById("campo-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

// ===== 2. Chave do localStorage =====
const CHAVE_STORAGE = "minha-lista-tarefas";

// ===== 3. Array de estado =====
// Busca o texto salvo, converte para array. Se não existir nada, começa com [].
let tarefas = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];

// ===== Função 1: salvar =====
function salvarTarefas() {
  // 1. Converte o array para texto JSON
  // 2. Grava no localStorage com a chave definida
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(tarefas));
}

// ===== Função 2: adicionar =====
function adicionarTarefa(texto) {
  // 1. Cria o objeto da nova tarefa
  const novaTarefa = {
    id: Date.now(),
    texto: texto.trim(),
    concluida: false
  };

  // 2. Insere no array
  tarefas.push(novaTarefa);

  // 3. Salva e 4. atualiza a tela
  salvarTarefas();
  renderizarTarefas();
}

// ===== Função 3: alternar concluída =====
function alternarTarefa(id) {
  // 1. map percorre o array; só inverte "concluida" na tarefa com o id certo
  tarefas = tarefas.map(function (tarefa) {
    if (tarefa.id === id) {
      return { id: tarefa.id, texto: tarefa.texto, concluida: !tarefa.concluida };
    }
    return tarefa;
  });

  // 2. e 3.
  salvarTarefas();
  renderizarTarefas();
}

// ===== Função 4: remover =====
function removerTarefa(id) {
  // 1. filter mantém só as tarefas com id DIFERENTE do informado
  tarefas = tarefas.filter(function (tarefa) {
    return tarefa.id !== id;
  });

  // 2. e 3.
  salvarTarefas();
  renderizarTarefas();
}

// ===== Função 5: renderizar =====
function renderizarTarefas() {
  // 1. Limpa a lista para não duplicar itens
  listaTarefas.innerHTML = "";

  // 2. Mensagem caso não haja tarefas
  if (tarefas.length === 0) {
    const vazio = document.createElement("li");
    vazio.textContent = "Nenhuma tarefa cadastrada.";
    vazio.classList.add("vazio");
    listaTarefas.appendChild(vazio);
    return;
  }

  // 3. Cria os elementos de cada tarefa e conecta os eventos pelo id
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

// ===== Eventos finais =====
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede o recarregamento da página

  const texto = campoTarefa.value.trim();
  if (texto === "") {
    return; // não adiciona tarefa vazia
  }

  adicionarTarefa(texto);
  campoTarefa.value = "";
  campoTarefa.focus();
});

// Carrega na tela as tarefas salvas anteriormente
renderizarTarefas();