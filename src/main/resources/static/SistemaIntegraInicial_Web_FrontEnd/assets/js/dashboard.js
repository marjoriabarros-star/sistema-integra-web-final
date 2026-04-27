/* =========================================
   DASHBOARD - INTEGRAÇÃO COM API SPRING BOOT
   Arquivo: assets/js/dashboard.js
   ========================================= */

document.addEventListener('DOMContentLoaded', async function() {
    
    // 1. Verificar se está logado
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    
    if (!usuarioLogado) {
        window.location.href = 'login.html';
        return;
    }
    
    // 2. Atualizar cabeçalho com dados reais
    document.getElementById('usuarioLogado').textContent = `Bem-vindo(a), ${usuarioLogado.cargo}!`;
    
    // 3. Configurar permissões no Menu 
    configurarPermissoes(usuarioLogado.cargo);
    
    // 4. Buscar dados da API para a Tabela de Processos
    await carregarProcessosRecentes();

    // 5. Configurar Botão Sair
    document.getElementById('btnSair').addEventListener('click', () => {
        if(confirm('Deseja sair?')) {
            localStorage.removeItem('usuarioLogado');
            window.location.href = 'login.html';
        }
    });
});

function configurarPermissoes(cargo) {
    const podeGerenciar = ['Administrador', 'Direção', 'Gerência', 'Supervisão'].includes(cargo);
    const podeGerenciarUsuarios = ['Administrador', 'Direção'].includes(cargo);

    const linkUsuarios = document.getElementById('menuUsuarios');
    const btnUsuarios = document.getElementById('btnAcessoUsuarios');

    // Exemplo de desabilitar link de usuários para quem não é Admin
    if (!podeGerenciarUsuarios) {
        if(linkUsuarios) linkUsuarios.style.opacity = '0.5';
        if(btnUsuarios) btnUsuarios.style.display = 'none';
    }
}

async function carregarProcessosRecentes() {
    const tbody = document.getElementById('tabelaProcessos');
    
    try {
        // Chamada GET para API
        const response = await fetch('/api/processos');
        if (!response.ok) throw new Error('Erro ao buscar processos');
        
        const processos = await response.json();
        
        // Pega os 5 mais recentes (ou todos, se quiser)
        const recentes = processos.slice(0, 5);

        tbody.innerHTML = recentes.map(p => {
            // Tratamento para quando 'setor' vem nulo da API
            const nomeSetor = (p.setor && p.setor.nomeSetor) ? p.setor.nomeSetor : 'N/A';
            
            return `
                <tr>
                    <td><strong>#${p.id.toString().padStart(3, '0')}</strong></td>
                    <td>${p.descricao}</td>
                    <td>${nomeSetor}</td>
                    <td><span class="badge badge-ativo">Ativo</span></td>
                </tr>
            `;
        }).join('');

    } catch (error) {
        console.error(error);
        tbody.innerHTML = `<tr><td colspan="4" class="text-center">Erro ao carregar dados.</td></tr>`;
    }
}