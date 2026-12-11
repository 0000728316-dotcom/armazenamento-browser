/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • AULA 25 (07/12/2026)
   LABORATÓRIO PRÁTICO: LOCALSTORAGE & JSON (4 BLOCOS)
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: SALVANDO E LENDO STRINGS (setItem & getItem)
   ==========================================================================
   Atividade 1.1: Salvando o Apelido no Navegador
   - Capture #input-apelido, #btn-salvar-apelido e #apelido-salvo.
   - Ao clicar em "Salvar", leia o valor digitado (usando .trim()).
   - Se não estiver vazio, salve no localStorage com a chave "apelidoUsuario"
     e atualize o texto de #apelido-salvo na tela.

   Atividade 1.2: Restauração Automática ao Abrir a Página
   - Logo ao carregar o script, verifique com localStorage.getItem("apelidoUsuario")
     se já existe um apelido salvo.
   - Se existir, exiba esse apelido em #apelido-salvo (teste pressionando F5!).
   ========================================================================== */

// Escreva o código do Bloco 1 abaixo:

let apelido = document.querySelector('#input-apelido');
let btnSalvar = document.querySelector('#btn-salvar-apelido');
let salvo = document.querySelector('#apelido-salvo');

btnSalvar.addEventListener('click', () => {
  let nickName = apelido.value.trim();

  if  (!nickName == ""){
    nickname = localStorage.setItem('apelidoUsuario', nickName);
    salvo.textContent = `Nickname: ${nickName}`;
  }
  })

  nickName = localStorage.getItem('apelidoUsuario');
  salvo.textContent = nickName;





/* ==========================================================================
   BLOCO 2: PREFERÊNCIA DE TEMA & REMOÇÃO DE CHAVES (removeItem)
   ==========================================================================
   Atividade 2.1: Apagando o Apelido Salvo
   - Capture o botão #btn-limpar-apelido.
   - Ao clicar, remova a chave "apelidoUsuario" usando localStorage.removeItem()
     e volte o texto de #apelido-salvo para "Visitante".

   Atividade 2.2: Tema Claro/Escuro Persistente
   - Capture o botão #btn-tema.
   - Ao clicar, alterne a classe "tema-claro" no document.body.
   - Salve no localStorage (chave "temaPreferido") o valor "claro" ou "escuro".
   - Ao carregar a página, leia "temaPreferido" e aplique "tema-claro" no body
     caso o valor salvo seja "claro".
   ========================================================================== */

// Escreva o código do Bloco 2 abaixo:

let bntApelido = document.querySelector ('#btn-limpar-apelido');

 bntApelido.addEventListener('click', () => {

 localStorage.removeItem('apelidoUsuario');

 salvo.textContent = 'Visitante';
})


let bntTema = document.querySelector ("#btn-tema");

bntTema.addEventListener('click', () => {
  const claro = document.body.classList.toggle('tema-claro');

  console.log (claro);

  if(claro){
    localStorage.setItem ('temaPreferido', 'claro');
    } else {
      localStorage.setItem ('temaPreferido', 'escuro');
    }
  });

  const temaSalvo = localStorage.getItem ('temaPreferido');
  if (temaSalvo ===  'claro'){
    document.body.classList.add('tema-claro');
  }








/* ==========================================================================
   BLOCO 3: SERIALIZANDO E RESTAURANDO ARRAYS (JSON.stringify & JSON.parse)
   ==========================================================================
   Atividade 3.1: Carregando Notas Salvas
   - Capture #form-anotacao, #input-anotacao, #lista-anotacoes e #total-anotacoes.
   - Leia a chave "minhasNotas" do localStorage usando JSON.parse().
   - Caso ainda não exista nada salvo (null), inicie com um array vazio [].
   - Crie uma função renderizarNotas() que atualize #lista-anotacoes e #total-anotacoes
     e chame-a ao iniciar a página.

   Atividade 3.2: Adicionando e Salvando Novas Notas
   - Escute o evento "submit" de #form-anotacao (com event.preventDefault()).
   - Se o texto digitado não estiver vazio, adicione ao array de notas, salve o
     array atualizado no localStorage usando JSON.stringify(), limpe o formulário
     e chame renderizarNotas().
   ========================================================================== */

// Escreva o código do Bloco 3 abaixo:


const anotacao = document.querySelector('#form-anotacao');
const inputAnotacao = document.querySelector ('#lista-anotacoes');
const listaAnotacao = document.querySelector('#lista-anotacoes');
const total = document.querySelector ('#total-anotacoes');
const minhasNotas = JSON.perse(localStorage) || [];





/* ==========================================================================
   BLOCO 4: LIMPEZA COMPLETA DA LISTA NO STORAGE
   ==========================================================================
   Atividade 4.1: Botão "Limpar Todas as Notas"
   - Capture o botão #btn-limpar-notas.
   - Ao clicar, esvazie o array de notas em memória, remova a chave "minhasNotas"
     do localStorage e chame renderizarNotas() para atualizar a tela para 0 notas.
   ========================================================================== */

// Escreva o código do Bloco 4 abaixo:


