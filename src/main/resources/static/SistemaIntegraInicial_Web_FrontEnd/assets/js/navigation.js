/* =========================================
   NAVEGAÇÃO ENTRE PÁGINAS - FUNCIONALIDADES
   Arquivo: assets/js/navigation.js
   ========================================= */

/**
 * Verifica se o usuário está logado
 * @returns {Object|null} - Dados do usuário ou null
 */
function getUsuarioLogado() {
    try {
        const usuario = localStorage.getItem('usuarioLogado');
        return usuario ? JSON.parse(usuario) : null;
    } catch (error) {
        console.error('Erro ao ler usuário logado:', error);
        return null;
    }
}

/**
 * Redireciona para login se usuário não estiver autenticado
 */
function exigirAutenticacao() {
    const usuario = getUsuarioLogado();
    
    if (!usuario) {
        // Salvar página atual para redirecionar após login
        localStorage.setItem('paginaRetorno', window.location.pathname);
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

/**
 * Configura links de navegação com verificação de permissão
 * @param {string} seletorLink - Seletor CSS do link
 * @param {Array<string>} cargosPermitidos - Lista de cargos com acesso
 */
function configurarLinkComPermissao(seletorLink, cargosPermitidos) {
    const link = document.querySelector(seletorLink);
    
    if (!link) return;
    
    const usuario = getUsuarioLogado();
    
    if (!usuario || !cargosPermitidos.includes(usuario.cargo)) {
        // Desabilitar link
        link.classList.add('desabilitado');
        link.style.pointerEvents = 'none';
        link.style.opacity = '0.5';
        
        // Adicionar tooltip explicativo
        link.title = 'Acesso restrito para seu cargo';
        
        // Impedir clique
        link.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Você não tem permissão para acessar esta funcionalidade.');
        });
    } else {
        // Garantir que link esteja habilitado
        link.classList.remove('desabilitado');
        link.style.pointerEvents = 'auto';
        link.style.opacity = '1';
        link.title = '';
    }
}

/**
 * Adiciona evento de logout a um botão
 * @param {string} seletorBotao - Seletor CSS do botão de sair
 */
function configurarBotaoSair(seletorBotao) {
    const btnSair = document.querySelector(seletorBotao);
    
    if (!btnSair) return;
    
    btnSair.addEventListener('click', function(event) {
        event.preventDefault();
        
        if (confirm('Deseja realmente sair do sistema?')) {
            localStorage.removeItem('usuarioLogado');
            localStorage.removeItem('paginaRetorno');
            window.location.href = 'login.html';
        }
    });
}

/**
 * Redireciona para página de retorno após login, ou dashboard por padrão
 */
function redirecionarAposLogin() {
    const paginaRetorno = localStorage.getItem('paginaRetorno');
    
    if (paginaRetorno && paginaRetorno !== 'login.html') {
        localStorage.removeItem('paginaRetorno');
        window.location.href = paginaRetorno;
    } else {
        window.location.href = 'dashboard.html';
    }
}

// Inicialização automática se estiver em página protegida
document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticação em páginas que não sejam login ou index
    const paginaAtual = window.location.pathname;
    const paginasPublicas = ['/login.html', '/index.html', '/'];
    
    if (!paginasPublicas.some(p => paginaAtual.includes(p))) {
        exigirAutenticacao();
    }
    
    // Configurar botão de sair se existir
    configurarBotaoSair('#btnSair');
});