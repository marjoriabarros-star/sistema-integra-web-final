/* =========================================
   GESTÃO DE PROCESSOS - CRUD COM API
   Arquivo: assets/js/processos.js
   ========================================= */

document.addEventListener('DOMContentLoaded', function() {
    carregarProcessos();

    // Eventos dos botões
    document.getElementById('btnNovoProcesso')?.addEventListener('click', abrirModalCriacao);
});

// --- FUNÇÕES DE BUSCA (READ) ---
async function carregarProcessos() {
    const tbody = document.getElementById('tabelaProcessos');
    tbody.innerHTML = '<tr><td colspan="5">Carregando...</td></tr>';

    try {
        const response = await fetch('/api/processos');
        const processos = await response.json();

        tbody.innerHTML = ''; // Limpa carregando
        
        processos.forEach(p => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${p.id}</td>
                <td>${p.descricao}</td>
                <td>${p.setor ? p.setor.nomeSetor : '-'}</td>
                <td><span class="badge badge-ativo">Ativo</span></td>
                <td>
                    <button class="btn-excluir" onclick="deletarProcesso(${p.id})">🗑️</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

    } catch (error) {
        alert('Erro ao carregar processos');
    }
}

// --- FUNÇÕES DE CRIAÇÃO (CREATE) ---
async function criarProcesso(descricao, setorId) {
    try {
        const novoProcesso = {
            descricao: descricao,
            setor: { id: setorId } // O Java espera um objeto Setor com ID
        };

        const response = await fetch('/api/processos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoProcesso)
        });

        if (response.ok) {
            alert('Processo criado com sucesso!');
            carregarProcessos(); // Recarrega a tabela
            fecharModal();
        } else {
            alert('Erro ao salvar.');
        }
    } catch (e) {
        console.error(e);
    }
}

// --- FUNÇÕES DE DELEÇÃO (DELETE) ---
async function deletarProcesso(id) {
    if (!confirm('Tem certeza que deseja excluir o processo #' + id + '?')) return;

    try {
        const response = await fetch('/api/processos/' + id, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert('Processo excluído!');
            carregarProcessos();
        } else {
            alert('Erro ao excluir.');
        }
    } catch (e) {
        console.error(e);
    }
}

// --- LÓGICA DE MODAL (UI SIMPLES) ---
function abrirModalCriacao() {
    const desc = prompt("Digite a descrição do novo processo:");
    if (desc) {
        // Simula ID de setor 1
        criarProcesso(desc, 1); 
    }
}

function fecharModal() {
    // Lógica para fechar modais p/ criar um HTML de modal mais complexo
}