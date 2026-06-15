document.addEventListener("DOMContentLoaded", function() {
      const abrirNotificacoes = document.getElementById('abrirNotificacoes');
      const fecharLateral = document.getElementById('fecharLateral');
      const barraLateral = document.getElementById('barraLateral');
      const contadorSino = document.getElementById('contadorSino');
      const listaMensagens = document.getElementById('listaMensagens');
      const btnLimpar = document.getElementById('btnLimpar');

      // Atualiza o contador de mensagens não lidas no sino
      function atualizarContadorSino() {
          const dados = JSON.parse(localStorage.getItem('mensagensPainel')) || [];
          if (dados.length > 0) {
              contadorSino.textContent = dados.length;
              contadorSino.style.display = 'block';
          } else {
              contadorSino.style.display = 'none';
          }
      }

      // Constrói os cards das mensagens dinamicamente na lateral
      function construirListaMensagens() {
          const dados = JSON.parse(localStorage.getItem('mensagensPainel')) || [];
          listaMensagens.innerHTML = '';

          if (dados.length === 0) {
              listaMensagens.innerHTML = '<p style="text-align:center; color:#999; padding:20px; font-size:13px; font-style:italic;">Nenhuma mensagem recebida.</p>';
              return;
          }

          dados.forEach(msg => {
              const card = document.createElement('div');
              card.className = 'card-usuario';
              
              card.innerHTML = `
                  <strong>👤 ${msg.nome}</strong>
                  <small>📅 ${msg.data}</small>
                  <p>${msg.mensagem}</p>
                  <span class="clique-aviso">✉️ Responder via Outlook</span>
              `;

              // Ao clicar no card, abre a ferramenta de e-mail (Outlook) configurada no PC
              card.addEventListener('click', function() {
                  const assunto = encodeURIComponent("Resposta ao seu contacto - Instituto USTP");
                  window.location.href = `mailto:${msg.email}?subject=${assunto}`;
              });

              listaMensagens.appendChild(card);
          });
      }

      // Abre e fecha a barra lateral ao clicar
      abrirNotificacoes.addEventListener('click', function() {
          barraLateral.classList.add('ativa');
          construirListaMensagens();
      });

      fecharLateral.addEventListener('click', function() {
          barraLateral.classList.remove('ativa');
      });

      // Permite limpar a memória local de mensagens
      btnLimpar.addEventListener('click', function() {
          if (confirm('Deseja apagar todas as mensagens recebidas?')) {
              localStorage.removeItem('mensagensPainel');
              construirListaMensagens();
              atualizarContadorSino();
          }
      });

      // Inicializa o contador ao carregar a página
      atualizarContadorSino();

      // Atualiza automaticamente caso cheguem novas mensagens em tempo real
      window.addEventListener('storage', function() {
          atualizarContadorSino();
          if (barraLateral.classList.contains('ativa')) {
              construirListaMensagens();
          }
      });
  }); 

 
 
  document.addEventListener("DOMContentLoaded", function() {
      // Elementos do Sino e da nova Gaveta
      const btnSino = document.getElementById('abrirNotificacoes'); // ID do seu contentor do Sino
      const contadorSino = document.getElementById('contadorSino');
      const painelGaveta = document.getElementById('painelMensagensGaveta');
      const listaMensagens = document.getElementById('listaMensagensGaveta');
      const btnLimpar = document.getElementById('btnLimparMensagens');

      // Atualiza a bolinha vermelha de notificações no sino
      function atualizarContadorSino() {
          if (!contadorSino) return;
          const dados = JSON.parse(localStorage.getItem('mensagensPainel')) || [];
          if (dados.length > 0) {
              contadorSino.textContent = dados.length;
              contadorSino.style.display = 'block';
          } else {
              contadorSino.style.display = 'none';
          }
      }

      // Renderiza as mensagens dentro da gaveta lateral
      function carregarMensagensNaGaveta() {
          const dados = JSON.parse(localStorage.getItem('mensagensPainel')) || [];
          listaMensagens.innerHTML = '';

          if (dados.length === 0) {
              listaMensagens.innerHTML = '<p style="text-align:center; color:#999; padding:20px; font-size:13px; font-style:italic;">Nenhuma mensagem recebida.</p>';
              return;
          }

          dados.forEach(msg => {
              const card = document.createElement('div');
              card.className = 'card-mensagem-utente';
              
              card.innerHTML = `
                  <strong>👤 ${msg.nome}</strong>
                  <small>📅 ${msg.data}</small>
                  <p>${msg.mensagem}</p>
                  <span class="aviso-responder">✉️ Responder via Outlook</span>
              `;

              // Abre o Outlook com o email do utilizador ao clicar na mensagem
              card.addEventListener('click', function() {
                  const assunto = encodeURIComponent("Resposta ao seu contacto - Instituto USTP");
                  window.location.href = `mailto:${msg.email}?subject=${assunto}`;
              });

              listaMensagens.appendChild(card);
          });
      }

      // FUNÇÃO DO SINO: Abre no primeiro clique, fecha no segundo clique
      if (btnSino) {
          btnSino.addEventListener('click', function() {
              // Verifica se a classe "aberta" já existe no painel
              if (painelGaveta.classList.contains('aberta')) {
                  painelGaveta.classList.remove('aberta'); // Se estava aberto, fecha
              } else {
                  painelGaveta.classList.add('aberta'); // Se estava fechado, abre
                  carregarMensagensNaGaveta(); // Carrega as mensagens atuais
              }
          });
      }

      // Botão para limpar o histórico das mensagens
      btnLimpar.addEventListener('click', function() {
          if (confirm('Deseja apagar todas as mensagens recebidas?')) {
              localStorage.removeItem('mensagensPainel');
              carregarMensagensNaGaveta();
              atualizarContadorSino();
          }
      });

      // Inicializa o contador ao carregar o painel
      atualizarContadorSino();

      // Atualiza em tempo real caso o administrador receba mensagens com a página aberta
      window.addEventListener('storage', function() {
          atualizarContadorSino();
          if (painelGaveta.classList.contains('aberta')) {
              carregarMensagensNaGaveta();
          }
      });
  }); 




let subscritos = [];
let filtrados = [];
let selecionados = new Set();
let centroIndex = 0; // Controla qual página está em destaque no meio

// Inicialização
window.onload = function() {
    carregarDados();
    document.getElementById('search').addEventListener('input', filtrarSubscritos);
    document.getElementById('btnSelectAll').addEventListener('click', alternarTodos);
    document.getElementById('btnReply').addEventListener('click', abrirOutlook);
    document.getElementById('prevBtn').addEventListener('click', mexeEsquerda);
    document.getElementById('nextBtn').addEventListener('click', mexeDireita);
};

function carregarDados() {
    // Busca dados inseridos na Página 1
    const raw = localStorage.getItem('subscritos');
    subscritos = raw ? JSON.parse(raw) : [];
    
    // Inverte o array temporariamente apenas para indexar a ordem de chegada (antigos = 1º, 2º)
    const total = subscritos.length;
    subscritos.reverse().forEach((item, index) => {
        item.numChegada = `${index + 1}º`;
    });
    subscritos.reverse(); // Retorna para visualização: Recentes no topo

    filtrados = [...subscritos];
    centroIndex = 0;
    renderizarPainel();
}

function renderizarPainel() {
    const listaContainer = document.getElementById('subscritosList');
    listaContainer.innerHTML = '';

    if (filtrados.length === 0) {
        listaContainer.innerHTML = '<div class="empty-msg">Nenhum subscrito ainda</div>';
        document.getElementById('counter').innerText = 'Mostrando 0 de 0 subscritos';
        atualizarPaginacao();
        return;
    }

    document.getElementById('counter').innerText = `Mostrando 1 a ${filtrados.length} de ${subscritos.length} subscritos`;

    filtrados.forEach((sub, index) => {
        const row = document.createElement('div');
        row.className = `row ${selecionados.has(sub.email) ? 'selected' : ''}`;
        row.id = `sub-row-${index}`;
        row.onclick = () => alternarLinha(sub.email);

        row.innerHTML = `
            <div class="row-num">${sub.numChegada}</div>
            <div class="row-name"><span class="check-icon"></span> ${sub.nome}</div>
            <div class="row-email">${sub.email}</div>
        `;
        listaContainer.appendChild(row);
    });

    atualizarPaginacao();
}

function alternarLinha(email) {
    if (selecionados.has(email)) {
        selecionados.delete(email);
    } else {
        selecionados.add(email);
    }
    renderizarPainel();
}

function alternarTodos() {
    if (selecionados.size === filtrados.length && filtrados.length > 0) {
        selecionados.clear();
    } else {
        filtrados.forEach(sub => selecionados.add(sub.email));
    }
    renderizarPainel();
}

function filtrarSubscritos() {
    const termo = document.getElementById('search').value.toLowerCase();
    filtrados = subscritos.filter(sub => 
        sub.nome.toLowerCase().includes(termo) || 
        sub.email.toLowerCase().includes(termo)
    );
    centroIndex = 0;
    renderizarPainel();
}

function abrirOutlook() {
    if (selecionados.size === 0) {
        alert('Por favor, selecione pelo menos um subscrito para responder.');
        return;
    }
    const listaEmails = Array.from(selecionados).join(';');
    window.location.href = `mailto:${listaEmails}`;
}

// Sistema de Paginação baseado no Elemento do Meio (Mapeado para rolagem de Linhas)
function atualizarPaginacao() {
    const wrapper = document.getElementById('pagesNumbers');
    wrapper.innerHTML = '';
    
    if (filtrados.length === 0) return;

    // Geramos um marcador para cada registro existente
    let totalPaginas = filtrados.length; 
    
    let inicio = Math.max(0, centroIndex - 1);
    let fim = Math.min(totalPaginas - 1, inicio + 2);
    
    if (fim - inicio < 2 && inicio > 0) {
        inicio = Math.max(0, fim - 2);
    }

    for (let i = inicio; i <= fim; i++) {
        const pNum = document.createElement('div');
        pNum.className = `page-num ${i === centroIndex ? 'active' : ''}`;
        pNum.innerText = i + 1;
        pNum.onclick = () => {
            centroIndex = i;
            renderizarPainel();
            moverScrollParaItem(centroIndex);
        };
        wrapper.appendChild(pNum);
    }
}

function mexeEsquerda() {
    if (centroIndex > 0) {
        centroIndex--;
        renderizarPainel();
        moverScrollParaItem(centroIndex);
    }
}

function mexeDireita() {
    if (centroIndex < filtrados.length - 1) {
        centroIndex++;
        renderizarPainel();
        moverScrollParaItem(centroIndex);
    }
}

function moverScrollParaItem(index) {
    // Quando clica no 1 (primeira pessoa cadastrada/mais antiga), rola até o fundo do container
    if(index === 0) {
        const container = document.getElementById('tableContainer');
        const alvo = document.getElementById(`sub-row-${filtrados.length - 1}`);
        if(alvo) container.scrollTop = alvo.offsetTop;
    } else {
        const container = document.getElementById('tableContainer');
        const alvo = document.getElementById(`sub-row-${index}`);
        if(alvo) container.scrollTop = alvo.offsetTop - 50;
    }
}




 



 const profileTrigger = document.getElementById('profile-trigger');
        const fileInput = document.getElementById('file-input');
        const profileImg = document.getElementById('profile-img');
        const avatarSvg = document.getElementById('avatar-svg');
        const actionMenu = document.getElementById('action-menu');
        const btnUpdate = document.getElementById('btn-update');
        const btnRemove = document.getElementById('btn-remove');

        let hasPhoto = false;

        // Função única para lidar com o clique ou toque no círculo
        function handleProfileClick(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (!hasPhoto) {
                // Abre a galeria ou câmara
                fileInput.click();
            } else {
                // Mostra/Esconde o menu
                actionMenu.classList.toggle('active');
            }
        }

        // Suporta tanto cliques de rato como toques no ecrã
        profileTrigger.addEventListener('click', handleProfileClick);

        // Quando o utilizador escolhe uma foto (funciona em PC e Telemóvel)
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    profileImg.src = event.target.result;
                    profileImg.style.display = 'block';
                    avatarSvg.style.display = 'none';
                    hasPhoto = true;
                }
                reader.readAsDataURL(file);
            }
            actionMenu.classList.remove('active');
        });

        // Opção: Atualizar Foto
        btnUpdate.addEventListener('click', (e) => {
            e.stopPropagation();
            fileInput.click();
            actionMenu.classList.remove('active');
        });

        // Opção: Remover Foto
        btnRemove.addEventListener('click', (e) => {
            e.stopPropagation();
            fileInput.value = '';
            profileImg.src = '';
            profileImg.style.display = 'none';
            avatarSvg.style.display = 'block';
            hasPhoto = false;
            actionMenu.classList.remove('active');
        });

        // Fecha o menu ao clicar/tocar fora dele
        document.addEventListener('click', () => {
            actionMenu.classList.remove('active');
        });