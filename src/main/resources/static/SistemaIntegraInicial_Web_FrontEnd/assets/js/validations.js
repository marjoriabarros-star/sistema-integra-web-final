/* =========================================
   VALIDAÇÕES GENÉRICAS - REUTILIZÁVEIS
   Arquivo: assets/js/validations.js
   ========================================= */

/**
 * Valida se um campo está vazio ou apenas com espaços
 * @param {string} valor - Valor a ser validado
 * @returns {boolean} - True se válido (não vazio)
 */
function validarNaoVazio(valor) {
    return valor && valor.trim().length > 0;
}

/**
 * Valida formato de e-mail
 * @param {string} email - E-mail a ser validado
 * @returns {boolean} - True se formato válido
 */
function validarFormatoEmail(email) {
    if (!email) return false;
    
    // Regex simples para validação de e-mail
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
}

/**
 * Valida tamanho mínimo de uma string
 * @param {string} valor - Valor a ser validado
 * @param {number} minimo - Tamanho mínimo permitido
 * @returns {boolean} - True se atender ao mínimo
 */
function validarTamanhoMinimo(valor, minimo) {
    return valor && valor.length >= minimo;
}

/**
 * Valida se dois campos têm o mesmo valor (ex: confirmar senha)
 * @param {string} valor1 - Primeiro valor
 * @param {string} valor2 - Segundo valor
 * @returns {boolean} - True se forem iguais
 */
function validarCamposIguais(valor1, valor2) {
    return valor1 === valor2;
}

/**
 * Mostra mensagem de erro em um campo de formulário
 * @param {HTMLElement} input - Elemento input
 * @param {HTMLElement} elementoErro - Elemento span para mensagem de erro
 * @param {string} mensagem - Texto do erro
 */
function mostrarErroCampo(input, elementoErro, mensagem) {
    input.classList.add('error');
    if (elementoErro) {
        elementoErro.textContent = mensagem;
        elementoErro.classList.add('visible');
    }
}

/**
 * Esconde mensagem de erro de um campo
 * @param {HTMLElement} input - Elemento input
 * @param {HTMLElement} elementoErro - Elemento span para mensagem de erro
 */
function esconderErroCampo(input, elementoErro) {
    input.classList.remove('error');
    if (elementoErro) {
        elementoErro.classList.remove('visible');
    }
}

/**
 * Formata um número como moeda brasileira (BRL)
 * @param {number} valor - Valor numérico
 * @returns {string} - Valor formatado como R$
 */
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

/**
 * Formata uma data para padrão brasileiro
 * @param {Date|string} data - Data a ser formatada
 * @returns {string} - Data no formato DD/MM/YYYY
 */
function formatarDataBR(data) {
    const d = new Date(data);
    return d.toLocaleDateString('pt-BR');
}

/**
 * Gera um ID único simples (para demonstração)
 * @returns {string} - ID único
 */
function gerarIdUnico() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Exportar funções para uso em outros arquivos (se usar módulos)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validarNaoVazio,
        validarFormatoEmail,
        validarTamanhoMinimo,
        validarCamposIguais,
        mostrarErroCampo,
        esconderErroCampo,
        formatarMoeda,
        formatarDataBR,
        gerarIdUnico
    };
}