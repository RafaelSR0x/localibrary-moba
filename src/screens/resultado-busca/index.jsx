import React, { useState, useEffect } from 'react';
import { ScrollView, ActivityIndicator } from 'react-native';
import Header from '../../components/Header';
import CardBook from '../../components/CardBook';
import { buscarLivrosPorTitulo } from '../../api/livrosService';
import {
    Container,
    ContentScroll,
    ResultsContainer,
    ResultsGrid,
    EmptyMessage,
    LoadingContainer,
    LoadingText,
    ResultsHeader,
    ResultsCount,
} from './style';

export default function ResultadoBusca({ route = {}, navigation }) {
    const [livros, setLivros] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState(route?.params?.query || '');
    const [showAll, setShowAll] = useState(route?.params?.showAll || false);
    const initialShowAll = route?.params?.showAll || false; // Guarda o estado inicial

    useEffect(() => {
        if (showAll) {
            carregarTodosLivros();
        } else {
            const query = searchQuery?.trim();
            if (query && query.length >= 2) {
                buscarLivrosPorQuery(query);
            } else if (initialShowAll && !query) {
                // Se veio do modo "todos os livros" e o campo está vazio, volta a mostrar todos
                setShowAll(true);
            }
        }
    }, [searchQuery, showAll, initialShowAll]);

    const carregarTodosLivros = async () => {
        setLoading(true);
        try {
            // Usa 'a' como busca genérica (letra comum em títulos)
            const dados = await buscarLivrosPorTitulo('a', {
                page: 0,
                size: 50,
                sortField: 'titulo',
                sortDir: 'ASC',
            });
            setLivros(dados.content || []);
        } catch (error) {
            console.error('Erro ao carregar todos os livros:', error);
            setLivros([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarLivrosPorQuery = async (query) => {
        const queryTrimmed = query?.trim() || '';

        // Validar se a query tem pelo menos 2 caracteres
        if (!queryTrimmed || queryTrimmed.length < 2) {
            setLivros([]);
            return;
        }

        setLoading(true);
        try {
            const dados = await buscarLivrosPorTitulo(queryTrimmed, {
                page: 0,
                size: 20,
            });
            setLivros(dados.content || []);
        } catch (error) {
            console.error('Erro ao buscar livros:', error);
            setLivros([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchSubmit = (query) => {
        const trimmedQuery = query.trim();
        if (trimmedQuery) {
            setShowAll(false); // Desativa o modo "todos os livros"
            setSearchQuery(trimmedQuery);
        } else if (initialShowAll) {
            // Se apagou tudo e veio do modo "todos os livros", volta a mostrar todos
            setShowAll(true);
            setSearchQuery('');
        } else {
            setSearchQuery('');
        }
    };

    const handleLivroPress = (idLivro) => {
        navigation.navigate('DetalhesLivro', { idLivro });
    };

    return (
        <Container>
            <Header
                onSearchSubmit={handleSearchSubmit}
                searchValue={searchQuery}
                searchPlaceholder={showAll ? 'Pesquise por título...' : 'Pesquise por título...'}
                
            />
            <ContentScroll>
                <ResultsContainer>
                    {loading ? (
                        <LoadingContainer>
                            <ActivityIndicator size="large" color="#002f87" />
                            <LoadingText>Buscando livros...</LoadingText>
                        </LoadingContainer>
                    ) : livros.length > 0 ? (
                        <>
                            <ResultsHeader>
                                <ResultsCount>
                                    {showAll
                                        ? `${livros.length} livro(s)`
                                        : `${livros.length} resultado(s) encontrado(s)`}
                                </ResultsCount>
                            </ResultsHeader>
                            <ResultsGrid>
                                {livros.map((livro) => (
                                    <CardBook
                                        key={livro.id}
                                        title={livro.titulo}
                                        description={livro.resumo || 'Sem resumo disponível'}
                                        image={
                                            livro.imagemCapa
                                                ? { uri: livro.imagemCapa }
                                                : require('../../assets/images/image.png')
                                        }
                                        onPress={() => handleLivroPress(livro.id)}
                                    />
                                ))}
                            </ResultsGrid>
                        </>
                    ) : (
                        <EmptyMessage>
                            {showAll ? 'Nenhum livro disponível' : `Nenhum livro encontrado para "${searchQuery}"`}
                        </EmptyMessage>
                    )}
                </ResultsContainer>
            </ContentScroll>
        </Container>
    );
}
