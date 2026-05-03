let tarefas = [];
let tarefasFiltradas = [];

// Atribuição de variáveis (IDs mantidos ou atualizados conforme o HTML)
const taskInput = document.getElementById('taskInput');
const btnAdicionar = document.getElementById('btnAdicionar');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.btnFiltro'); // Mantido querySelectorAll para classes
const inputBusca = document.getElementById('inputBusca');
const btnBusca = document.getElementById('btnBusca');
const limparInput = document.getElementById('limparInput');
const resultadosBusca = document.getElementById('resultados');

// Contadores
const countTotal = document.getElementById('countTotal');
const countAtivas = document.getElementById('countAtivas');
const countConcluidas = document.getElementById('countConcluidas');

let filtroAtual = 'todas';
let termoBusca = '';

function renderizarTarefas() {
  taskList.innerHTML = '';

  tarefasFiltradas = tarefas.filter(t => {
    if (filtroAtual === 'ativas') return !t.concluida;
    if (filtroAtual === 'concluidas') return t.concluida;
    return true;
  });

  if (termoBusca !== '') {
    tarefasFiltradas = tarefasFiltradas.filter(t => t.nome.toLowerCase().includes(termoBusca.toLowerCase()));
  }

  tarefasFiltradas.forEach(t => {
    const listItem = document.createElement('li');

    // Itens de lista ainda usam classes pois são múltiplos elementos
    if (t.concluida) {
      listItem.classList.add('completed');
    } else {
      listItem.classList.add('ativo');
    }

    listItem.innerHTML = `
      <button class="btn-remove" onclick="removerTarefa(${t.id})">×</button>  
      <button class="btn-check" onclick="toggleConcluida(${t.id})">
        ${t.concluida ? '❍' : '✓'}
      </button>
      <span>${t.nome}</span>
     `;

    taskList.appendChild(listItem);
  });
  atualizarContadores();
  resultadoBuscador();
}

function adicionarTarefa() {
  const textoTarefa = taskInput.value.trim();
  if (textoTarefa === "") return;

  const novaTarefa = {
    id: Date.now(),
    nome: textoTarefa,
    concluida: false
  };

  tarefas.push(novaTarefa);
  taskInput.value = "";
  renderizarTarefas();
}

function removerTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  renderizarTarefas();
}

function toggleConcluida(id) {
  tarefas = tarefas.map(t => {
    if (t.id === id) {
      return { ...t, concluida: !t.concluida };
    }
    return t;
  });
  renderizarTarefas();
}

function atualizarContadores() {
  const total = tarefas.length;
  const ativas = tarefas.filter(t => !t.concluida).length;
  const concluidas = tarefas.filter(t => t.concluida).length;

  countTotal.textContent = `Total: ${total}`;
  countAtivas.textContent = `Ativas: ${ativas}`;
  countConcluidas.textContent = `Concluídas: ${concluidas}`;
}

function resultadoBuscador() {
  if (inputBusca.value !== '') {
    resultadosBusca.textContent = (tarefasFiltradas.length !== 0) 
      ? `${tarefasFiltradas.length} resultado(s).` 
      : `Sem resultado(s).`;
  } else {
    resultadosBusca.textContent = ``;
  }
}

function buscarTarefa() {
  termoBusca = inputBusca.value.trim();
  renderizarTarefas();
}

function limparBuscador() {
  inputBusca.value = "";
  termoBusca = '';
  renderizarTarefas();
  resultadosBusca.textContent = ``;
}

// Event Listeners
btnAdicionar.onclick = adicionarTarefa;
btnBusca.onclick = buscarTarefa;
limparInput.onclick = limparBuscador;

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') adicionarTarefa();
});

inputBusca.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') buscarTarefa();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filtroAtual = btn.dataset.filter;
    renderizarTarefas();
  });
});