
  // =========================
  // MENU MOBILE
  // =========================

  const menuBtn = document.querySelector(".menu-btn");
  const mobileMenu = document.querySelector(".mobile-menu");

  if(menuBtn){

    menuBtn.addEventListener("click", () => {

      mobileMenu.classList.toggle("active");

    });

  }

 
  
 
  // =========================
  // GALERIA DINÂMICA
  // =========================

//   const gallery = document.querySelector(".gallery");

//   const extraImages = [

//     "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=1200",

//     "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200",

//     "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200",

//     "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200"

//   ];

//   let expanded = false;

//   function verMaisGaleria(){

//     if(!expanded){

//       extraImages.forEach(img => {

//         const image = document.createElement("img");

//         image.src = img;

//         gallery.appendChild(image);

//       });

//       expanded = true;

//       document.querySelector("#btnGaleria")
//       .innerHTML = "Ver Menos";

//     }else{

//       const allImages = gallery.querySelectorAll("img");

//       for(let i = 4; i < allImages.length; i++){

//         allImages[i].remove();

//       }

//       expanded = false;

//       document.querySelector("#btnGaleria")
//       .innerHTML = "Ver Mais";

//     }

//   }

  // =========================
  // MODAL DOS PROFESSORES
  // =========================

  const profCards = document.querySelectorAll(".prof-card");

  profCards.forEach(card => {

    card.addEventListener("click", () => {

      const nome = card.querySelector("h3").innerText;

      const area = card.querySelector("p").innerText;

      alert(
        "Professor: " + nome +
        "\nEspecialidade: " + area +
        "\n\nEste professor pertence ao corpo docente da USTP."
      );

    });

  });

  // =========================
  // FORMULÁRIO CONTACTO
  // =========================

  // const form = document.querySelector("form");

  // form.addEventListener("submit", (e) => {

  //   e.preventDefault();

  //   const nome =
  //     form.querySelector("input[type='text']").value;

  //   alert(
  //     "Mensagem enviada com sucesso, " + nome + "!"
  //   );

  //   form.reset();

  // });

   


 
function toggleNavbar(){

    const navbar =
    document.getElementById("navbar");

    const body =
    document.body;

    const icon =
    document.getElementById("arrowIcon");

    navbar.classList.toggle("closed");

    body.classList.toggle("nav-closed");

    if(navbar.classList.contains("closed")){

        icon.classList.remove("bx-chevron-left");

        icon.classList.add("bx-chevron-right");

    }else{

        icon.classList.remove("bx-chevron-right");

        icon.classList.add("bx-chevron-left");

    }

}




const navbar = document.getElementById("navbar");
const stickyPoint = navbar.offsetTop;

window.addEventListener("scroll", function () {

    if (window.scrollY >= stickyPoint) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }

});




  
/* ========================================= */
/* NEWSLETTER MODERNA */
/* ========================================= */


   // Simulação de salvamento local para testar a segunda página imediatamente
        document.getElementById('subForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            
            let subscritos = JSON.parse(localStorage.getItem('subscritos')) || [];
            subscritos.push({ nome, email, data: new Date().getTime() });
            localStorage.setItem('subscritos', JSON.stringify(subscritos));
            
            alert('Subscrição realizada com sucesso!');
            this.reset();
        });

 
 

 
  document.getElementById('formContacto').addEventListener('submit', function(e) {
      e.preventDefault(); // Impede que a página recarregue

      // Captura o que o utilizador digitou
      const nome = document.getElementById('clienteNome').value;
      const email = document.getElementById('clienteEmail').value;
      const mensagem = document.getElementById('clienteMensagem').value;
      const dataEnvio = new Date().toLocaleString('pt-PT');

      // Cria a estrutura da mensagem
      const novaMensagem = { nome, email, mensagem, data: dataEnvio };

      // Guarda localmente na memória do navegador
      let listaMensagens = JSON.parse(localStorage.getItem('mensagensPainel')) || [];
      listaMensagens.unshift(novaMensagem);
      localStorage.setItem('mensagensPainel', JSON.stringify(listaMensagens));

      alert('Mensagem enviada com sucesso ao administrador!');
      this.reset(); // Limpa o formulário automaticamente
  });












 /* 
=======================================================================

                  GOOGLE TRANSLATE API

=======================================================================
 */
 



        // ============================================
        // === ELEMENTOS DO DOM ======================
        // ============================================
        const themeToggle = document.getElementById('themeToggle');
        const langToggle = document.getElementById('langToggle');
        const langDropdown = document.getElementById('langDropdown');
        const cookieBanner = document.getElementById('cookieBanner');
        const cookieAccept = document.getElementById('cookieAccept');
        const cookieDecline = document.getElementById('cookieDecline');
        const html = document.documentElement;

        // ============================================
        // === FUNÇÃO: APLICAR TEMA ==================
        // ============================================
        function applyTheme(theme) {
            if (theme === 'dark') {
                html.setAttribute('data-theme', 'dark');
                themeToggle.textContent = '🌙';
                themeToggle.title = 'Mudar para modo claro';
            } else {
                html.removeAttribute('data-theme');
                themeToggle.textContent = '☀️';
                themeToggle.title = 'Mudar para modo escuro';
            }
        }

 
 

 
    // Armazena o código SVG dos ícones para reutilizar no JavaScript
    const sunIcon = `<svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>`;
    const moonIcon = `<svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;

    function applyTheme(theme) {
        const html = document.documentElement;
        const themeToggle = document.getElementById('themeToggle');

        if (theme === 'dark') {
            html.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = moonIcon; // Injeta o SVG da Lua
            themeToggle.title = 'Mudar para modo claro';
        } else {
            html.removeAttribute('data-theme');
            themeToggle.innerHTML = sunIcon; // Injeta o SVG do Sol
            themeToggle.title = 'Mudar para modo escuro';
        }
    } 


 
 



        // ============================================
        // === FUNÇÃO: MUDAR IDIOMA (GOOGLE) =========
        // ============================================
        function changeLanguage(lang) {
            // Fecha o dropdown
            langDropdown.classList.remove('active');

            if (lang === 'pt') {
                // Volta para Português - recarrega a página sem tradução
                // Remove o cookie do Google Translate
                document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname + ';';
                document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + window.location.hostname + ';';

                // Remove o hash da URL
                if (window.location.hash.includes('googtrans')) {
                    window.location.hash = '';
                }

                // Recarrega a página para limpar a tradução
                window.location.reload();
                return;
            }

            if (lang === 'en') {
                // Traduz para Inglês
                // Método 1: Via cookie googtrans
                var domain = window.location.hostname;
                document.cookie = 'googtrans=/pt/en; path=/; domain=' + domain;
                document.cookie = 'googtrans=/pt/en; path=/; domain=.' + domain;

                // Método 2: Via hash na URL
                window.location.hash = '#googtrans(pt|en)';

                // Recarrega para aplicar
                window.location.reload();
                return;
            }

            // Se cookies aceites, guarda preferência
            if (localStorage.getItem('cookiesAccepted') === 'true') {
                localStorage.setItem('userLanguage', lang);
            }
        }

        // ============================================
        // === FUNÇÃO: GUARDAR PREFERÊNCIAS ===========
        // ============================================
        function savePreferences() {
            const theme = html.getAttribute('data-theme') || 'light';
            const lang = localStorage.getItem('userLanguage') || 'pt';

            localStorage.setItem('userTheme', theme);
            localStorage.setItem('userLanguage', lang);
            localStorage.setItem('cookiesAccepted', 'true');
        }

        // ============================================
        // === FUNÇÃO: CARREGAR PREFERÊNCIAS ==========
        // ============================================
        function loadPreferences() {
            const savedTheme = localStorage.getItem('userTheme');
            const savedLang = localStorage.getItem('userLanguage');
            const cookiesAccepted = localStorage.getItem('cookiesAccepted');

            // Aplica tema
            if (savedTheme) {
                applyTheme(savedTheme);
            }

            // Se cookies foram aceites
            if (cookiesAccepted === 'true') {
                // Se idioma guardado for EN, aplica tradução
                if (savedLang === 'en') {
                    // Verifica se já está traduzido
                    if (!document.cookie.includes('googtrans=/pt/en') && !window.location.hash.includes('googtrans(pt|en)')) {
                        changeLanguage('en');
                    }
                }
                // Não mostra banner
                cookieBanner.classList.remove('show');
            } else {
                // Mostra banner de cookies
                setTimeout(() => {
                    cookieBanner.classList.add('show');
                }, 1000);
            }
        }

        // ============================================
        // === EVENTO: CLIQUE NO BOTÃO DE TEMA =======
        // ============================================
        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);

            if (localStorage.getItem('cookiesAccepted') === 'true') {
                savePreferences();
            }
        });

        // ============================================
        // === EVENTO: CLIQUE NO BOTÃO DE IDIOMA =====
        // ============================================
        langToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });

        // Fechar dropdown ao clicar fora
        document.addEventListener('click', () => {
            langDropdown.classList.remove('active');
        });

        // ============================================
        // === EVENTO: ACEITAR COOKIES ===============
        // ============================================
        cookieAccept.addEventListener('click', () => {
            savePreferences();
            cookieBanner.classList.remove('show');
        });

        // ============================================
        // === EVENTO: RECUSAR COOKIES ===============
        // ============================================
        cookieDecline.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'false');
            cookieBanner.classList.remove('show');
        });

        // ============================================
        // === INICIALIZAÇÃO =========================
        // ============================================
        document.addEventListener('DOMContentLoaded', () => {
            loadPreferences();
        });



        


        // botao admin


        // Dados corretos simulados para validação
const CREDENCIAIS_CORRETAS = {
    nome: "admin",
    email: "admin@email.com",
    senha: "123"
};

const openModalBtn = document.getElementById('openModalBtn');
const loginModal = document.getElementById('loginModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');
const loginForm = document.getElementById('loginForm');
const toastContainer = document.getElementById('toastContainer');

// Abrir Modal com animação
openModalBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

// Função para fechar o Modal
function fecharModal() {
    loginModal.classList.remove('active');
    loginForm.reset();
}

closeModalBtn.addEventListener('click', fecharModal);
cancelBtn.addEventListener('click', fecharModal);

// Fechar ao clicar fora do conteúdo
window.addEventListener('click', (e) => {
    if (e.target === loginModal) fecharModal();
});

// Criar alertas estilosos no canto inferior
function mostrarErro(mensagem) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = mensagem; // Corrigido de 'mensaje' para 'mensagem'
    
    toastContainer.appendChild(toast);
    
    // Remove o alerta do HTML após a animação acabar (4 segundos)
    setTimeout(() => {
        toast.remove();
    }, 4000);
}


// Validação do Formulário
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nomeInserido = document.getElementById('adminName').value.trim();
    const emailInserido = document.getElementById('adminEmail').value.trim();
    const senhaInserida = document.getElementById('adminPassword').value;

    // Validação individual com base no erro exato
    if (nomeInserido !== CREDENCIAIS_CORRETAS.nome) {
        mostrarErro("Nome incorreto");
        return;
    }
    
    if (emailInserido !== CREDENCIAIS_CORRETAS.email) {
        mostrarErro("E-mail incorreto");
        return;
    }
    
    if (senhaInserida !== CREDENCIAIS_CORRETAS.senha) {
        mostrarErro("Palavra-passe incorreta");
        return;
        
    }

    // Se tudo estiver correto, redireciona
    window.location.href = "administrador.html";
});


// ========================================
//       scroll para a posição exata
// ========================================


function irParaPosicao(posicaoExata) {
        window.scrollTo({
            // ⬇️ ESTA É A PARTE QUE DEFINE O LUGAR FIXO DA PÁGINA:
            // O número define a distância exata em pixels a partir do topo da página.
            // Exemplo: 0 vai para o início. 500 vai exatamente para a marca de 500px abaixo do topo.
            // Não importa quantas vezes você clique, a página sempre vai parar no mesmo lugar.
            top: posicaoExata,
           
            // Mantém a rolagem suave até o ponto definido
            behavior: 'smooth'
        });
    }





 







/* parte de noticia  */
 


/* ===========================
CARREGAR DADOS DA NOTÍCIA
=========================== */

let noticias =
JSON.parse(
localStorage.getItem("noticias")
) || [];

const container =
document.getElementById("container");

/* ===========================
SEM NOT�CIAS
=========================== */

if(noticias.length === 0){

container.innerHTML=`
<div class="vazio">
Nenhuma notícia disponível.
</div>
`;

}

/* ===========================
MOSTRAR S� 3 MAIS RECENTES
=========================== */

let recentes_bb =
noticias.slice(0,3);

/* ===========================
CRIAR CARDS
=========================== */

recentes_bb.forEach((n,index)=>{

const card =
document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${n.imagem}">

<div class="conteudo">

<div class="titulo">${n.titulo || "Sem título"}</div>

<div class="texto">${n.resumo || "Sem texto"}</div>

</div>

`;

card.addEventListener("click",()=>{

localStorage.setItem(
"noticiaSelecionada",
index
);

window.location.href =
"pagina_noticia.html";

});

container.appendChild(card);

});





















      /* usuario ve imagem */




      
/* ======================
CARREGAR IMAGENS
====================== */

const imagens =
JSON.parse(
localStorage.getItem("galeriaImagens")
) || [];

const galeria =
document.getElementById(
"galeriaPrincipal"
);

/* ======================
SEM IMAGENS
====================== */

if(imagens.length===0){

galeria.innerHTML=`
<div class="vazio">
Nenhuma imagem disponível.
</div>
`;

}

/* ======================
MOSTRAR APENAS 8
====================== */

const recentes =
imagens.slice(0,8);

recentes.forEach((imagem,index)=>{

const card =
document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${imagem}">

`;

card.addEventListener(
"click",
()=>{

localStorage.setItem(
"imagemSelecionada",
index
);

window.location.href=
"pagina_galeria.html";

}
);

galeria.appendChild(card);

});





