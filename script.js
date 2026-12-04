// Nome usado para guardar os dados da academia no navegador
const CHAVE = "academiaDasDivas_v1";

// Recupera os dados salvos no navegador
function lerDados() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || {
      alunos: [], presencas: [], espera: []
    };
  } catch {
    return { alunos: [], presencas: [], espera: [] };
  }
}

// Guarda os dados recuperados em uma variável
let dados = lerDados();

// Salva as informações atualizadas no navegador
function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(dados));
}

// Busca um elemento HTML pelo seu ID
function porId(id) {
  return document.getElementById(id);
}

// Protege os textos para evitar que sejam interpretados como HTML
function textoSeguro(valor) {
  return String(valor).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}

// Exibe mensagens na tela
function mostrarMensagem(id, mensagem) {
  const elemento = porId(id);
  if (elemento) elemento.textContent = mensagem;
}

// Atualiza os números apresentados no painel inicial
function atualizarPainel() {
  if (porId("totalAlunos"))
    porId("totalAlunos").textContent = dados.alunos.length;

  if (porId("totalPresencas"))
    porId("totalPresencas").textContent = dados.presencas.length;

  if (porId("totalEspera"))
    porId("totalEspera").textContent = dados.espera.length;
}

// Preenche os campos de seleção com os alunos cadastrados
function opcoesAlunos(id) {
  const select = porId(id);
  if (!select) return;

  const valorAnterior = select.value;

  select.innerHTML = '<option value="">Escolha um aluno</option>' +
    dados.alunos.map(aluno =>
      `<option value="${textoSeguro(aluno.matricula)}">${textoSeguro(aluno.nome)} — ${textoSeguro(aluno.matricula)}</option>`
    ).join("");

  if (dados.alunos.some(a => a.matricula === valorAnterior))
    select.value = valorAnterior;
}

// Mostra os alunos cadastrados e permite pesquisar por nome ou matrícula
function desenharAlunos(filtro = "") {
  const lista = porId("listaAlunos");
  if (!lista) return;

  const termo = filtro.trim().toLowerCase();

  const encontrados = dados.alunos.filter(a =>
    a.nome.toLowerCase().includes(termo) ||
    a.matricula.toLowerCase().includes(termo)
  );

  if (!encontrados.length) {
    lista.innerHTML = '<p class="vazio">Nenhum aluno encontrado.</p>';
    return;
  }

  // Cria um cartão para cada aluno cadastrado
  lista.innerHTML = encontrados.map(aluno => `
    <div class="item">
      <div>
        <b>${textoSeguro(aluno.nome)}</b>
        <small>Matrícula: ${textoSeguro(aluno.matricula)} · Mensalidade: ${textoSeguro(aluno.status)}</small>
        <small>Treino: ${textoSeguro(aluno.treino || "Não informado")} · Acesso: ${aluno.bloqueado ? "Bloqueado" : "Liberado"}</small>
      </div>
      <button class="botao perigo excluir-aluno" data-matricula="${textoSeguro(aluno.matricula)}" type="button">Excluir</button>
    </div>
  `).join("");
}

// Exibe os nomes que estão na lista de espera
function desenharEspera() {
  const lista = porId("listaEspera");
  if (!lista) return;

  lista.innerHTML = dados.espera.length
    ? dados.espera.map((nome, indice) => `
      <div class="item">
        <span>${indice + 1}. ${textoSeguro(nome)}</span>
        <button class="botao perigo remover-espera" data-indice="${indice}" type="button">Remover</button>
      </div>
    `).join("")
    : '<p class="vazio">A lista está vazia.</p>';
}

// Exibe o histórico de presenças registradas
function desenharHistorico() {
  const lista = porId("historico");
  if (!lista) return;

  lista.innerHTML = dados.presencas.length
    ? [...dados.presencas].reverse().map(p => `
      <div class="item">
        <span><b>${textoSeguro(p.nome)}</b><small>${textoSeguro(p.hora)}</small></span>
        <span>✓ Presença</span>
      </div>
    `).join("")
    : '<p class="vazio">Nenhuma presença registrada.</p>';
}

// Atualiza todas as informações e listas do sistema
function atualizarTudo() {
  atualizarPainel();
  desenharAlunos(porId("busca")?.value || "");
  desenharEspera();
  desenharHistorico();

  opcoesAlunos("alunoCheckin");
  opcoesAlunos("alunoPagamento");
  opcoesAlunos("alunoAcesso");
}

// Inicia as funções de acordo com a página aberta
function iniciarPagina() {
  atualizarTudo();

  // Realiza o cadastro de um novo aluno
  const formAluno = porId("formAluno");

  if (formAluno) {
    formAluno.addEventListener("submit", evento => {
      evento.preventDefault();

      const nome = porId("nome").value.trim();
      const matricula = porId("matricula").value.trim();
      const status = porId("status").value;
      const treino = porId("treino").value.trim();

      // Verifica se os campos obrigatórios foram preenchidos
      if (!nome || !matricula) {
        mostrarMensagem("mensagemCadastro", "Preencha nome e matrícula.");
        return;
      }

      // Impede o cadastro de duas pessoas com a mesma matrícula
      if (dados.alunos.some(a =>
        a.matricula.toLowerCase() === matricula.toLowerCase()
      )) {
        mostrarMensagem("mensagemCadastro", "Essa matrícula já está cadastrada.");
        return;
      }

      // Adiciona o novo aluno à lista
      dados.alunos.push({
        nome,
        matricula,
        status,
        treino,
        bloqueado: false
      });

      salvar();
      formAluno.reset();
      atualizarTudo();

      mostrarMensagem("mensagemCadastro", "Aluno cadastrado com sucesso! 💗");
    });
  }

  // Permite pesquisar alunos pelo nome ou matrícula
  porId("busca")?.addEventListener("input", evento =>
    desenharAlunos(evento.target.value)
  );

  // Exclui um aluno após a confirmação
  porId("listaAlunos")?.addEventListener("click", evento => {
    const botao = evento.target.closest(".excluir-aluno");
    if (!botao) return;

    const matricula = botao.dataset.matricula;

    if (!confirm("Tem certeza que deseja excluir este aluno?"))
      return;

    dados.alunos = dados.alunos.filter(a =>
      a.matricula !== matricula
    );

    salvar();
    atualizarTudo();
  });

  // Registra a presença do aluno na academia
  porId("formCheckin")?.addEventListener("submit", evento => {
    evento.preventDefault();

    const matricula = porId("alunoCheckin").value;
    const aluno = dados.alunos.find(a => a.matricula === matricula);

    if (!aluno) {
      mostrarMensagem("mensagemCheckin", "Cadastre ou selecione um aluno primeiro.");
      return;
    }

    // Verifica se o aluno pode registrar presença
    if (aluno.bloqueado || aluno.status !== "Em dia") {
      mostrarMensagem("mensagemCheckin", "Acesso não liberado. Verifique mensalidade e bloqueio.");
      return;
    }

    // Salva o nome e o horário da presença
    dados.presencas.push({
      nome: aluno.nome,
      hora: new Date().toLocaleString("pt-BR")
    });

    salvar();
    atualizarTudo();

    mostrarMensagem("mensagemCheckin", "Check-in registrado com sucesso! ✨");
  });

  // Adiciona um nome à lista de espera
  porId("formEspera")?.addEventListener("submit", evento => {
    evento.preventDefault();

    const nome = porId("nomeEspera").value.trim();
    if (!nome) return;

    dados.espera.push(nome);
    salvar();
    evento.target.reset();
    atualizarTudo();
  });

  // Remove um nome da lista de espera
  porId("listaEspera")?.addEventListener("click", evento => {
    const botao = evento.target.closest(".remover-espera");
    if (!botao) return;

    dados.espera.splice(Number(botao.dataset.indice), 1);
    salvar();
    atualizarTudo();
  });

  // Registra o pagamento da mensalidade de um aluno
  porId("formPagamento")?.addEventListener("submit", evento => {
    evento.preventDefault();

    const matricula = porId("alunoPagamento").value;
    const aluno = dados.alunos.find(a => a.matricula === matricula);

    if (!aluno) {
      mostrarMensagem("mensagemPagamento", "Selecione um aluno.");
      return;
    }

    aluno.status = "Em dia";
    salvar();
    atualizarTudo();

    mostrarMensagem("mensagemPagamento", `Pagamento de ${aluno.nome} registrado!`);
  });

  // Altera o acesso de um aluno, bloqueando ou desbloqueando
  function alterarAcesso(bloqueado) {
    const matricula = porId("alunoAcesso").value;
    const aluno = dados.alunos.find(a => a.matricula === matricula);

    if (!aluno) {
      mostrarMensagem("mensagemAcesso", "Selecione um aluno.");
      return;
    }

    aluno.bloqueado = bloqueado;
    salvar();
    atualizarTudo();

    mostrarMensagem(
      "mensagemAcesso",
      `Acesso de ${aluno.nome}: ${bloqueado ? "bloqueado" : "liberado"}.`
    );
  }

  // Botão para bloquear o acesso
  porId("bloquear")?.addEventListener("click", () =>
    alterarAcesso(true)
  );

  // Botão para liberar o acesso
  porId("desbloquear")?.addEventListener("click", () =>
    alterarAcesso(false)
  );

  // Verifica se o cupom informado é válido
  porId("formCupom")?.addEventListener("submit", evento => {
    evento.preventDefault();

    const codigo = porId("cupom").value.trim().toUpperCase();

    mostrarMensagem(
      "mensagemCupom",
      codigo === "DIVAS10"
        ? "Cupom válido! Desconto demonstrativo de 10% aplicado. 🎉"
        : "Cupom inválido. Tente DIVAS10."
    );
  });
}

// Executa o sistema quando a página termina de carregar
document.addEventListener("DOMContentLoaded", iniciarPagina);
