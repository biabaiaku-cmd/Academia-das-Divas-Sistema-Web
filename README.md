# 💜 Academia das Divas — Sistema Web

<p align="center">
  <strong>Seu treino, sua rotina, seu brilho! ✨</strong>
</p>

## 📌 Sobre o projeto

O **Academia das Divas** é um sistema web desenvolvido como projeto acadêmico na área de Técnico em Informática. Seu objetivo é facilitar a organização e o gerenciamento de uma academia por meio de uma plataforma digital simples, intuitiva e visualmente agradável.

O sistema reúne funcionalidades que auxiliam no controle de alunos, mensalidades, frequência, lista de espera e gerenciamento de acesso. A proposta é demonstrar como a programação web pode ser utilizada para solucionar necessidades do cotidiano de um estabelecimento.

## 🎯 Objetivos

- Desenvolver um sistema de gerenciamento de academia.
- Facilitar o cadastro e a consulta de alunos.
- Organizar o controle de mensalidades.
- Registrar a frequência dos alunos.
- Disponibilizar ferramentas para a equipe administrativa.
- Aplicar conhecimentos de HTML, CSS e JavaScript em um projeto prático.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estruturação das páginas e formulários. |
| CSS3 | Estilização, cores, organização e responsividade. |
| JavaScript | Funcionalidades, validações e interatividade. |
| LocalStorage | Armazenamento dos dados diretamente no navegador. |

## ✨ Funcionalidades do sistema

### 1. 🏠 Painel principal

A página inicial apresenta um resumo das informações da academia, permitindo visualizar:

- Quantidade de alunos cadastrados.
- Total de presenças registradas.
- Quantidade de pessoas na lista de espera.
- Atalhos para acessar as principais áreas do sistema.

### 2. 📝 Gerenciamento de alunos

A área de alunos permite realizar o cadastro e a organização dos registros.

**Principais funcionalidades:**
- Cadastro de alunos com nome completo e matrícula.
- Definição do status da mensalidade (em dia ou pendente).
- Registro da ficha de treino.
- Pesquisa de alunos pelo nome ou matrícula.
- Exclusão de cadastros existentes.
- Identificação de alunos com acesso bloqueado ou liberado.
- Verificação de matrículas duplicadas.

### 3. 🎟️ Controle de frequência

O módulo de frequência permite acompanhar a presença dos alunos na academia.

**Funcionalidades:**
- Registro de check-in dos alunos.
- Armazenamento da data e do horário da presença.
- Histórico de presenças registradas.
- Lista de espera para novos alunos.
- Adição e remoção de nomes da lista de espera.

Um detalhe importante é que o sistema verifica a situação do aluno antes de permitir o check-in. Caso a mensalidade esteja pendente ou o acesso esteja bloqueado, a presença não será registrada.

### 4. 👩‍💼 Gerenciamento da equipe

Essa área reúne ferramentas demonstrativas para a recepção e a gerência da academia.

**Funcionalidades:**
- Seleção de alunos para registrar pagamentos.
- Atualização do status da mensalidade após o pagamento.
- Bloqueio do acesso de alunos.
- Desbloqueio do acesso de alunos.
- Mensagens de confirmação das operações.

### 5. 🎁 Sistema de cupons

O projeto também possui uma funcionalidade demonstrativa de validação de cupons promocionais.

- Código disponível para teste: `DIVAS10`.
- Verificação do código informado.
- Exibição de mensagem indicando se o cupom é válido.
- Simulação de um desconto de 10%.

## ⚙️ Funcionamento do código

O arquivo `script.js` concentra a lógica principal do sistema.

Algumas funções importantes são:

**`lerDados()`**

Recupera as informações armazenadas no LocalStorage do navegador, incluindo alunos, presenças e lista de espera.

**`salvar()`**

Atualiza o armazenamento local sempre que alguma informação é modificada.

**`atualizarPainel()`**

Atualiza automaticamente os números apresentados no painel principal.

**`desenharAlunos()`**

Exibe os alunos cadastrados em formato de cartões e permite filtrar os registros pelo nome ou matrícula.

**`desenharHistorico()`**

Organiza e apresenta o histórico de presenças registradas.

**`atualizarTudo()`**

Atualiza os dados e as listas do sistema, mantendo as informações exibidas sincronizadas com os registros armazenados.

**`alterarAcesso()`**

Permite modificar a situação de acesso de um aluno, realizando o bloqueio ou desbloqueio.

Além dessas funções, o código utiliza eventos JavaScript, validações de formulários e manipulação do DOM para tornar a plataforma interativa.

## 📂 Organização dos arquivos

O projeto está organizado da seguinte maneira:

```text
Academia-das-Divas-Sistema-Web/
│
├── index.html       # Página inicial e painel principal
├── alunos.html      # Cadastro e gerenciamento de alunos
├── frequencia.html  # Controle de frequência e lista de espera
├── equipe.html      # Ferramentas administrativas
├── style.css        # Estilização visual do sistema
├── script.js        # Lógica e funcionalidades
└── README.md        # Documentação do projeto
```

## 🎨 Identidade visual

A interface foi desenvolvida com uma proposta visual delicada e moderna, utilizando tons de rosa e lilás, elementos decorativos e ícones que representam a identidade da Academia das Divas.

A navegação foi organizada em quatro áreas principais: Início, Alunos, Frequência e Equipe, facilitando a utilização do sistema.

## ▶️ Como executar o projeto

1. Faça o download ou clone este repositório.
2. Extraia os arquivos, caso tenha feito o download.
3. Abra a pasta do projeto.
4. Execute o arquivo `index.html` em um navegador.
5. Navegue pelas opções disponíveis e teste as funcionalidades.

Não é necessário instalar dependências ou configurar um servidor para executar a versão atual.

## 💾 Armazenamento de dados

O projeto utiliza o `LocalStorage`, recurso do navegador que permite armazenar informações localmente.

Dessa forma, os cadastros e registros continuam disponíveis quando a página é atualizada, desde que os dados do navegador não sejam apagados.

**Observação:** esta versão é demonstrativa e não utiliza banco de dados ou autenticação real. Os dados ficam armazenados no navegador em que o sistema é utilizado.

## 📚 Considerações finais

O desenvolvimento da Academia das Divas proporcionou a aplicação prática dos conhecimentos adquiridos durante o curso Técnico em Informática, principalmente nas áreas de desenvolvimento web e lógica de programação.

O projeto demonstra como HTML, CSS e JavaScript podem trabalhar em conjunto para criar uma aplicação funcional, com diferentes módulos de gerenciamento e uma interface intuitiva.

Além de desenvolver habilidades técnicas, o trabalho permitiu compreender melhor a importância da organização de dados, da validação de informações e da criação de soluções digitais para situações reais.

---

<p align="center">
  💗 <strong>ACADEMIA DAS DIVAS</strong> 💗
  <br>
  <em>Seu treino, sua rotina, seu brilho!</em>
</p>

**Projeto acadêmico — Técnico em Informática.**
