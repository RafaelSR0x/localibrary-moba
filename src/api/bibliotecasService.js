import api from './api';

/**
 * Serviço para gerenciar requisições relacionadas a bibliotecas
 */

/**
 * Lista todas as bibliotecas ativas
 * GET /bibliotecas
 *
 * @param {object} options - Opções de paginação e ordenação
 *   - page: Página (0-based)
 *   - size: Tamanho da página
 *   - sortField: Campo para ordenar (ex: nomeFantasia)
 *   - sortDir: Direção ASC ou DESC
 * @returns {Promise} Página de bibliotecas
 */
export const listarBibliotecas = async (options = {}) => {
    try {
        const params = {};

        if (options.page !== undefined) {
            params.page = parseInt(options.page, 10);
        }
        if (options.size !== undefined) {
            params.size = parseInt(options.size, 10);
        }
        if (options.sortField) {
            params.sortField = options.sortField;
        }
        if (options.sortDir) {
            params.sortDir = options.sortDir;
        }

        const response = await api.get('/bibliotecas', { params });
        return response.data;
    } catch (error) {
        console.error('Erro ao listar bibliotecas:', error);
        throw error;
    }
};
/**
 * Busca detalhes de uma biblioteca específica
 * GET /bibliotecas/{id_biblioteca}
 *
 * @param {number} idBiblioteca - ID da biblioteca
 * @returns {Promise} Detalhes da biblioteca
 */
export const buscarDetalheBiblioteca = async (idBiblioteca) => {
    try {
        const response = await api.get(`/bibliotecas/${idBiblioteca}`);
        return response.data;
    } catch (error) {
        console.error(`Erro ao buscar biblioteca ${idBiblioteca}:`, error);
        throw error;
    }
};
