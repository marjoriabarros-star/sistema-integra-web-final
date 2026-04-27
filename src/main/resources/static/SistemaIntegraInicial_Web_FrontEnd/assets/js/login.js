/* =========================================
   TELA DE LOGIN - INTEGRAÇÃO COM API SPRING BOOT
   Arquivo: assets/js/login.js
   ========================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    const formLogin = document.getElementById('formLogin');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const mensagemErro = document.getElementById('mensagemErro');
    
    // === VALIDAÇÃO EM TEMPO REAL ===
    emailInput.addEventListener('blur', () => {
        if(!emailInput.value) mostrarErro('email', 'O e-mail é obrigatório');
        else limparErro('email');
    });

    // === SUBMISSÃO DO FORMULÁRIO (CONSUMINDO API) ===
    formLogin.addEventListener('submit', async function(event) {
        event.preventDefault(); 
        mensagemErro.style.display = 'none';

        // 1. Captura dados
        const email = emailInput.value.trim();
        const senha = senhaInput.value;

        // 2. Validação simples
        if (!email || !senha) {
            mostrarMensagemErro('Preencha todos os campos!');
            return;
        }

        mostrarCarregamento(true);

        try {
            // 3. Chamada para a API Spring Boot
            const resposta = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email, senha: senha })
            });

            // 4. Processa resposta
            if (resposta.ok) {
                const dadosUsuario = await resposta.json();
                
                // Salva no LocalStorage para manter a sessão
                localStorage.setItem('usuarioLogado', JSON.stringify(dadosUsuario));
                
                // Redireciona para Dashboard
                window.location.href = 'dashboard.html';
            } else {
                // Erro 401 (Não autorizado) ou 500
                mostrarMensagemErro('E-mail ou senha inválidos. Tente novamente.');
                senhaInput.value = ''; 
                senhaInput.focus();
            }

        } catch (erro) {
            console.error('Erro na conexão:', erro);
            mostrarMensagemErro('Erro ao conectar com o servidor.');
        } finally {
            mostrarCarregamento(false);
        }
    });

    // === FUNÇÕES AUXILIARES ===
    function mostrarCarregamento(loading) {
        const btn = formLogin.querySelector('button[type="submit"]');
        if (loading) {
            btn.disabled = true;
            btn.innerHTML = '⏳ Entrando...';
        } else {
            btn.disabled = false;
            btn.innerHTML = 'Entrar no Sistema';
        }
    }

    function mostrarMensagemErro(texto) {
        mensagemErro.textContent = texto;
        mensagemErro.style.display = 'block';
    }

    function mostrarErro(campo, msg) {
        const el = document.getElementById(campo);
        const elError = document.getElementById(campo + 'Error');
        if(el) el.classList.add('error');
        if(elError) { elError.textContent = msg; elError.style.display = 'block'; }
    }

    function limparErro(campo) {
        const el = document.getElementById(campo);
        const elError = document.getElementById(campo + 'Error');
        if(el) el.classList.remove('error');
        if(elError) elError.style.display = 'none';
    }
});