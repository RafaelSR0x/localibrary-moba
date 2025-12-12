import api from './api';

/**
 * Serviço para gerenciar requisições relacionadas a livros
 */

/**
 * Busca detalhes completos de um livro
 * GET /livros/{id_livro}
 *
 * @param {number} idLivro - ID do livro
 * @returns {Promise} Dados do livro com detalhes completos
 */
export const buscarDetalhesLivro = async (idLivro) => {
    try {
        const response = await api.get(`/livros/${idLivro}`);
        return response.data;
    } catch (error) {
        console.error(`Erro ao buscar detalhes do livro ${idLivro}:`, error);
        throw error;
    }
};

/**
 * Busca bibliotecas que possuem o livro
 * GET /livros/{id_livro}/bibliotecas
 *
 * @param {number} idLivro - ID do livro
 * @param {object} options - Opções: { lat, lon } para ordenação por proximidade
 * @returns {Promise} Lista de bibliotecas
 */
export const buscarBibliotecasDoLivro = async (idLivro, options = {}) => {
    try {
        const params = {};
        if (options.lat && options.lon) {
            params.lat = options.lat;
            params.lon = options.lon;
        }

        const response = await api.get(`/livros/${idLivro}/bibliotecas`, { params });
        return response.data;
    } catch (error) {
        console.error(`Erro ao buscar bibliotecas do livro ${idLivro}:`, error);
        throw error;
    }
};

/**
 * Busca livros por título
 * GET /livros?titulo={titulo}
 *
 * @param {string} titulo - Termo de busca
 * @param {object} options - Opções de paginação { page, size, sortField, sortDir }
 * @returns {Promise} Página de livros
 */
export const buscarLivrosPorTitulo = async (titulo, options = {}) => {
    try {
        const params = { titulo };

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

        console.log('Parâmetros enviados para busca de livros:', params);

        const response = await api.get('/livros', { params });
        return response.data;
    } catch (error) {
        console.error('Erro ao buscar livros:', error);
        throw error;
    }
};

/**
 * Busca livros populares
 * GET /livros/populares
 *
 * @returns {Promise} Top 10 livros mais populares
 */
export const buscarLivrosPopulares = async () => {
    try {
        const response = await api.get('/livros/populares');
        return response.data;
    } catch (error) {
        console.error('Erro ao buscar livros populares:', error);
        throw error;
    }
};

/**
 * Lista todos os livros
 * GET /livros
 *
 * @param {object} options - Opções de paginação { page, size, sortField, sortDir }
 * @returns {Promise} Página de livros
 */
export const listarTodosLivros = async (options = {}) => {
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

        const response = await api.get('/livros', { params });
        return response.data;
    } catch (error) {
        console.error('Erro ao listar todos os livros:', error);
        throw error;
    }
};
