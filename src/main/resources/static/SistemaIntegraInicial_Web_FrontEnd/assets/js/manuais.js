/* =========================================
   GESTÃO DE MANUAIS - CRUD COM API
   Arquivo: assets/js/manuais.js
   ========================================= */

document.addEventListener('DOMContentLoaded', function() {
    carregarManuais();
    document.getElementById('btnNovoManual')?.addEventListener('click', abrirModalManual);
});

async function carregarManuais() {
    const tbody = document.getElementById('tabelaManuais');
    tbody.innerHTML = '<tr><td colspan="4">Carregando manuais...</td></tr>';

    try {
        const response = await fetch('/api/manuais');
        const manuais = await response.json();

        tbody.innerHTML = '';
        
        manuais.forEach(m => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>📄 ${m.titulo}</strong></td>
                <td>${m.descricao || 'Sem descrição'}</td>
                <td><a href="${m.urlArquivo}" target="_blank" class="btn-secundario">Baixar</a></td>
                <td>
                    <button class="btn-excluir" onclick="deletarManual(${m.id})">🗑️</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

    } catch (error) {
        alert('Erro ao carregar manuais');
    }
}

async function deletarManual(id) {
    if(!confirm('Excluir manual?')) return;
    try {
        const res = await fetch('/api/manuais/' + id, { method: 'DELETE' });
        if(res.ok) {
            alert('Excluído!');
            carregarManuais();
        }
    } catch(e) { console.error(e); }
}

function abrirModalManual() {
    const titulo = prompt("Título do Manual:");
    const url = prompt("URL do arquivo (Ex: /docs/manual.pdf):");
    
    if(titulo && url) {
        criarManual(titulo, "Descrição padrão", url);
    }
}

async function criarManual(titulo, descricao, url) {
    try {
        const novo = { titulo, descricao, urlArquivo: url };
        const res = await fetch('/api/manuais', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(novo)
        });

        if(res.ok) {
            alert('Manual criado!');
            carregarManuais();
        }
    } catch(e) { console.error(e); }
}