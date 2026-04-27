/*
 * Arquivo: assets/js/utils.js
 * Descrição: Funções utilitárias reutilizáveis em todo o sistema
 * Autor: Marjori Barros
 * Data: Abril/2026
 */

/**
 * Formata uma data para o padrão brasileiro (DD/MM/AAAA)
 * @param {string|Date} data - Data a ser formatada
 * @returns {string} Data formatada ou string vazia
 */
function formatarDataBR(data) {
    if (!data) return '';
    const d = new Date(data);
    return isNaN(d.getTime()) ? '' : d.toLocaleDateString('pt-BR');
}

/**
 * Formata um número para moeda brasileira (R$)
 * @param {number} valor - Valor numérico
 * @returns {string} Valor formatado
 */
function formatarMoeda(valor) {
    if (valor === null || valor === undefined || isNaN(valor)) return 'R$ 0,00';
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/**
 * Gera um ID único simples (útil para simular chaves primárias em tabelas estáticas)
 * @returns {string} ID alfanumérico
 */
function gerarIdUnico() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

/**
 * Normaliza texto: remove acentos, espaços extras e converte para minúsculas
 * Ideal para buscas e comparações
 * @param {string} texto 
 * @returns {string}
 */
function normalizarTexto(texto) {
    if (!texto) return '';
    return texto.trim().toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Exibe uma mensagem temporária na tela (efeito "toast")
 * @param {string} mensagem - Texto a ser exibido
 * @param {string} tipo - 'sucesso', 'erro' ou 'aviso'
 * @param {number} duracao - Tempo em ms (padrão: 3000)
 */
function mostrarToast(mensagem, tipo = 'sucesso', duracao = 3000) {
    // Cria o elemento visual
    const toast = document.createElement('div');
    toast.className = 'toast-toast';
    toast.textContent = mensagem;
    
    // Cores baseadas no tipo
    const cores = {
        sucesso: '#28a745',
        erro: '#dc3545',
        aviso: '#ffc107'
    };
    
    toast.style.cssText = `
        position: fixed; top: 20px; right: 20px; padding: 14px 24px;
        border-radius: 10px; color: white; font-weight: 500; z-index: 9999;
        background: ${cores[tipo] || cores.sucesso};
        box-shadow: 0 6px 16px rgba(0,0,0,0.2);
        animation: toastEntrada 0.3s ease;
        cursor: pointer;
    `;
    
    document.body.appendChild(toast);
    
    // Remove após o tempo definido
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duracao);
    
    // Remove ao clicar
    toast.addEventListener('click', () => toast.remove());
}

// Injeta a animação CSS dinamicamente (só uma vez)
if (!document.getElementById('toast-animacao')) {
    const estilo = document.createElement('style');
    estilo.id = 'toast-animacao';
    estilo.textContent = `
        @keyframes toastEntrada {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(estilo);
}