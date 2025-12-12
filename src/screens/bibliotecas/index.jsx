import React, { useState, useEffect, useMemo } from 'react';
import { ActivityIndicator, Alert, FlatList } from 'react-native';
import Header from '../../components/Header';
import LibraryCard from '../../components/LibraryCard';
import CardBook from '../../components/CardBook';
import { listarBibliotecas, buscarDetalheBiblioteca } from '../../api/bibliotecasService';
import { buscarLivrosPopulares } from '../../api/livrosService';
import {
    Container,
    TabsContainer,
    TabButton,
    TabButtonText,
    ListContainer,
    LoadingContainer,
    LoadingText,
    ErrorContainer,
    ErrorText,
    RetryButton,
    RetryButtonText,
    LoadingMoreContainer,
} from './style';

export default function Bibliotecas({ navigation }) {
    const [bibliotecas, setBibliotecas] = useState([]);
    const [livrosPopulares, setLivrosPopulares] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('bibliotecas'); // 'bibliotecas' ou 'livros'

    useEffect(() => {
        carregarBibliotecas(0);
        carregarLivrosPopulares();
    }, []);

    const carregarLivrosPopulares = async () => {
        try {
            const dados = await buscarLivrosPopulares();
            setLivrosPopulares(dados || []);
        } catch (err) {
            console.error('Erro ao carregar livros populares:', err);
        }
    };

    const carregarBibliotecas = async (pageNum) => {
        try {
            if (pageNum === 0) {
                setLoading(true);
                setError(null);
            } else {
                setLoadingMore(true);
            }

            const dados = await listarBibliotecas({
                page: pageNum,
                size: 10,
                sortField: 'nomeFantasia',
                sortDir: 'ASC',
            });

            if (pageNum === 0) {
                setBibliotecas(dados.content);
            } else {
                setBibliotecas((prev) => [...prev, ...dados.content]);
            }

            setPage(pageNum);
            setHasMore(!dados.last);
        } catch (err) {
            console.error('Erro ao carregar bibliotecas:', err);
            if (pageNum === 0) {
                setError('Não foi possível carregar as bibliotecas.');
                Alert.alert('Erro', 'Não foi possível carregar as bibliotecas.');
            }
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    const handleLoadMore = () => {
        if (hasMore && !loadingMore && !loading) {
            carregarBibliotecas(page + 1);
        }
    };

    const handleSearchSubmit = (query) => {
        if (query.trim()) {
            setSearchQuery(query.trim());
        }
    };

    const handleLivroPress = (idLivro) => {
        navigation.navigate('DetalhesLivro', { idLivro });
    };

    const handleBibliotecaPress = async (idBiblioteca) => {
        try {
            // Pegar os dados da lista
            const bibliotecaDaLista = bibliotecas.find((bib) => bib.id === idBiblioteca);

            console.log('Biblioteca da lista:', bibliotecaDaLista);

            // Buscar detalhes da API
            const detalhes = await buscarDetalheBiblioteca(idBiblioteca);

            console.log('Detalhes da API:', detalhes);

            // Mesclar: prioriza API, mas garante dados da lista se faltarem
            const bibliotecaCompleta = {
                ...bibliotecaDaLista,
                ...detalhes,
                // Garantir que latitude/longitude da lista sejam preservados se faltarem na API
                latitude: detalhes.latitude || bibliotecaDaLista?.latitude,
                longitude: detalhes.longitude || bibliotecaDaLista?.longitude,
                horariosFuncionamento: detalhes.horariosFuncionamento || bibliotecaDaLista?.horariosFuncionamento,
            };

            console.log('Biblioteca completa mesclada:', bibliotecaCompleta);

            navigation.navigate('DetalhesBiblioteca', { biblioteca: bibliotecaCompleta });
        } catch (err) {
            console.error('Erro ao carregar detalhes da biblioteca:', err);
            Alert.alert('Erro', 'Não foi possível carregar os detalhes da biblioteca.');
        }
    };

    const filteredBibliotecas = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return bibliotecas;
        return bibliotecas.filter((item) => item.nomeFantasia?.toLowerCase().includes(query));
    }, [bibliotecas, searchQuery]);

    const filteredLivros = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return livrosPopulares;
        return livrosPopulares.filter(
            (item) => item.titulo?.toLowerCase().includes(query) || item.resumo?.toLowerCase().includes(query)
        );
    }, [livrosPopulares, searchQuery]);

    const renderBibliotecaCard = ({ item }) => (
        <LibraryCard biblioteca={item} onPress={() => handleBibliotecaPress(item.id)} />
    );

    const renderLivroCard = ({ item }) => (
        <CardBook
            title={item.titulo}
            description={item.resumo || 'Sem resumo disponível'}
            image={item.imagemCapa ? { uri: item.imagemCapa } : require('../../assets/images/image.png')}
            onPress={() => handleLivroPress(item.id)}
        />
    );

    if (loading && activeTab === 'bibliotecas') {
        return (
            <Container>
                <Header onSearchSubmit={handleSearchSubmit} />
                <LoadingContainer>
                    <ActivityIndicator size="large" color="#004fb0" />
                    <LoadingText>Carregando bibliotecas...</LoadingText>
                </LoadingContainer>
            </Container>
        );
    }

    if (error && bibliotecas.length === 0 && activeTab === 'bibliotecas') {
        return (
            <Container>
                <Header onSearchSubmit={handleSearchSubmit} />
                <ErrorContainer>
                    <ErrorText>{error}</ErrorText>
                    <RetryButton onPress={() => carregarBibliotecas(0)}>
                        <RetryButtonText>Tentar Novamente</RetryButtonText>
                    </RetryButton>
                </ErrorContainer>
            </Container>
        );
    }

    return (
        <Container>
            <Header onSearchSubmit={handleSearchSubmit} />

            <TabsContainer>
                <TabButton active={activeTab === 'bibliotecas'} onPress={() => setActiveTab('bibliotecas')}>
                    <TabButtonText active={activeTab === 'bibliotecas'}>Bibliotecas de Mapa</TabButtonText>
                </TabButton>
                <TabButton active={activeTab === 'livros'} onPress={() => setActiveTab('livros')}>
                    <TabButtonText active={activeTab === 'livros'}>Livros Populares</TabButtonText>
                </TabButton>
            </TabsContainer>

            <ListContainer>
                {activeTab === 'bibliotecas' ? (
                    <FlatList
                        key="bibliotecas-list"
                        data={filteredBibliotecas}
                        renderItem={renderBibliotecaCard}
                        keyExtractor={(item) => item.id.toString()}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={
                            loadingMore ? (
                                <LoadingMoreContainer>
                                    <ActivityIndicator size="small" color="#004fb0" />
                                </LoadingMoreContainer>
                            ) : null
                        }
                    />
                ) : (
                    <FlatList
                        key="livros-grid"
                        data={filteredLivros}
                        renderItem={renderLivroCard}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={2}
                        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 10 }}
                    />
                )}
            </ListContainer>
        </Container>
    );
}
