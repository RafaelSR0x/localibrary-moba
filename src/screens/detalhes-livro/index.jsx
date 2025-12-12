import React, { useState, useEffect } from 'react';
import { ActivityIndicator, Alert, ScrollView } from 'react-native';
import Header from '../../components/Header';
import BookDetailsTabs from '../../components/BookDetailsTabs';
import CardBook from '../../components/CardBook';
import { buscarDetalhesLivro, buscarBibliotecasDoLivro, buscarLivrosPopulares } from '../../api/livrosService';
import {
    Container,
    ContentScroll,
    BookSection,
    BookImageLarge,
    BookTitle,
    BookAuthor,
    TagsContainer,
    Tag,
    TagText,
    ContentSection,
    Section,
    SectionTitle,
    BibliotecaCard,
    BibliotecaImage,
    BibliotecaInfo,
    BibliotecaNome,
    BibliotecaEndereco,
    BibliotecaTelefone,
    EmptyMessage,
    ReserveButton,
    ReserveButtonText,
    AuthorSection,
    AuthorImage,
    AuthorName,
    BiographySection,
    BiographyText,
    ReadMoreButton,
    ReadMoreText,
    SinopseSection,
    SinopseText,
    InfoSection,
    InfoRow,
    InfoLabel,
    InfoValue,
    LoadingContainer,
    LoadingText,
    ErrorContainer,
    ErrorText,
    RetryButton,
    RetryButtonText,
} from './style';

export default function DetalhesLivro({ route, navigation }) {
    const [activeTab, setActiveTab] = useState('geral');
    const [livro, setLivro] = useState(null);
    const [bibliotecas, setBibliotecas] = useState([]);
    const [livrosPopulares, setLivrosPopulares] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Pega o ID do livro das props de navegação
    const idLivro = route?.params?.idLivro || route?.params?.id_livro;

    useEffect(() => {
        if (idLivro) {
            carregarDadosLivro();
            carregarLivrosPopulares();
        } else {
            setLoading(false);
            setError('ID do livro não fornecido');
        }
    }, [idLivro]);

    const carregarDadosLivro = async () => {
        try {
            setLoading(true);
            setError(null);

            // Busca detalhes do livro
            const dadosLivro = await buscarDetalhesLivro(idLivro);
            setLivro(dadosLivro);

            // Busca bibliotecas que possuem o livro
            // TODO: Adicionar geolocalização do usuário para ordenação por proximidade
            const dadosBibliotecas = await buscarBibliotecasDoLivro(idLivro);
            setBibliotecas(dadosBibliotecas);
        } catch (err) {
            console.error('Erro ao carregar dados do livro:', err);
            setError('Não foi possível carregar os detalhes do livro. Tente novamente.');
            Alert.alert('Erro', 'Não foi possível carregar os detalhes do livro.');
        } finally {
            setLoading(false);
        }
    };

    const carregarLivrosPopulares = async () => {
        try {
            const dados = await buscarLivrosPopulares();
            setLivrosPopulares(dados);
        } catch (err) {
            console.error('Erro ao carregar livros populares:', err);
        }
    };

    const handleSearchSubmit = (query) => {
        if (query.trim()) {
            navigation.navigate('ResultadoBusca', { query: query.trim() });
        }
    };

    if (loading) {
        return (
            <Container>
                <Header onSearchSubmit={handleSearchSubmit} />
                <LoadingContainer>
                    <ActivityIndicator size="large" color="#004fb0" />
                    <LoadingText>Carregando detalhes do livro...</LoadingText>
                </LoadingContainer>
            </Container>
        );
    }

    if (error || !livro) {
        return (
            <Container>
                <Header onSearchSubmit={handleSearchSubmit} />
                <ErrorContainer>
                    <ErrorText>{error || 'Livro não encontrado'}</ErrorText>
                    <RetryButton onPress={carregarDadosLivro}>
                        <RetryButtonText>Tentar Novamente</RetryButtonText>
                    </RetryButton>
                </ErrorContainer>
            </Container>
        );
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'geral':
                return (
                    <>
                        <Section>
                            <SectionTitle>Bibliotecas Disponíveis:</SectionTitle>
                            {bibliotecas.length === 0 ? (
                                <EmptyMessage>Nenhuma biblioteca possui este livro no momento.</EmptyMessage>
                            ) : (
                                bibliotecas.map((biblioteca) => (
                                    <BibliotecaCard key={biblioteca.id}>
                                        <BibliotecaImage source={require('../../assets/images/logo.png')} />
                                        <BibliotecaInfo>
                                            <BibliotecaNome>{biblioteca.nomeFantasia}</BibliotecaNome>
                                            <BibliotecaEndereco>
                                                {biblioteca.endereco.logradouro}, {biblioteca.endereco.numero} -{' '}
                                                {biblioteca.endereco.bairro}
                                            </BibliotecaEndereco>
                                            <BibliotecaTelefone>{biblioteca.telefone}</BibliotecaTelefone>
                                        </BibliotecaInfo>
                                        <ReserveButton>
                                            <ReserveButtonText>Ver Mapa</ReserveButtonText>
                                        </ReserveButton>
                                    </BibliotecaCard>
                                ))
                            )}
                        </Section>

                        {livro.livrosSimilares && livro.livrosSimilares.length > 0 && (
                            <Section>
                                <SectionTitle>Livros Similares:</SectionTitle>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {livro.livrosSimilares.map((livroSimilar) => (
                                        <CardBook
                                            key={livroSimilar.id}
                                            title={livroSimilar.titulo}
                                            description={livroSimilar.autor}
                                            onPress={() => console.log('Navegar para livro:', livroSimilar.id)}
                                        />
                                    ))}
                                </ScrollView>
                            </Section>
                        )}

                        {livrosPopulares.length > 0 && (
                            <Section>
                                <SectionTitle>Livros mais populares:</SectionTitle>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {livrosPopulares.map((livroPopular) => (
                                        <CardBook
                                            key={livroPopular.id}
                                            title={livroPopular.titulo}
                                            description={livroPopular.autor}
                                            onPress={() => console.log('Navegar para livro:', livroPopular.id)}
                                        />
                                    ))}
                                </ScrollView>
                            </Section>
                        )}
                    </>
                );

            case 'autor':
                return (
                    <>
                        <AuthorSection>
                            {livro.fotoAutor && <AuthorImage source={{ uri: livro.fotoAutor }} />}
                            <AuthorName>{livro.autor}</AuthorName>
                        </AuthorSection>

                        {livro.resumo && (
                            <BiographySection>
                                <BiographyText>{livro.resumo}</BiographyText>
                            </BiographySection>
                        )}

                        {livrosPopulares.length > 0 && (
                            <Section>
                                <SectionTitle>Outros livros populares:</SectionTitle>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {livrosPopulares.map((livroPopular) => (
                                        <CardBook
                                            key={livroPopular.id}
                                            title={livroPopular.titulo}
                                            description={livroPopular.autor}
                                            onPress={() => console.log('Navegar para livro:', livroPopular.id)}
                                        />
                                    ))}
                                </ScrollView>
                            </Section>
                        )}
                    </>
                );

            case 'sinopse':
                return (
                    <>
                        <SinopseSection>
                            <SinopseText>{livro.resumo || 'Sinopse não disponível.'}</SinopseText>
                        </SinopseSection>

                        {livro.livrosSimilares && livro.livrosSimilares.length > 0 && (
                            <Section>
                                <SectionTitle>Livros Similares:</SectionTitle>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {livro.livrosSimilares.map((livroSimilar) => (
                                        <CardBook
                                            key={livroSimilar.id}
                                            title={livroSimilar.titulo}
                                            description={livroSimilar.autor}
                                            onPress={() => console.log('Navegar para livro:', livroSimilar.id)}
                                        />
                                    ))}
                                </ScrollView>
                            </Section>
                        )}
                    </>
                );

            case 'informacoes':
                const informacoesTecnicas = [
                    { label: 'Editora', value: livro.editora || 'Não informado' },
                    { label: 'Ano de publicação', value: livro.anoPublicacao || 'Não informado' },
                    { label: 'ISBN', value: livro.isbn || 'Não informado' },
                    { label: 'Gêneros', value: livro.generos ? Array.from(livro.generos).join(', ') : 'Não informado' },
                ];

                return (
                    <>
                        <InfoSection>
                            {informacoesTecnicas.map((info, index) => (
                                <InfoRow key={index}>
                                    <InfoLabel>- {info.label}:</InfoLabel>
                                    <InfoValue>{info.value}</InfoValue>
                                </InfoRow>
                            ))}
                        </InfoSection>

                        {livrosPopulares.length > 0 && (
                            <Section>
                                <SectionTitle>Livros populares:</SectionTitle>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {livrosPopulares.map((livroPopular) => (
                                        <CardBook
                                            key={livroPopular.id}
                                            title={livroPopular.titulo}
                                            description={livroPopular.autor}
                                            onPress={() => console.log('Navegar para livro:', livroPopular.id)}
                                        />
                                    ))}
                                </ScrollView>
                            </Section>
                        )}
                    </>
                );

            default:
                return null;
        }
    };

    return (
        <Container>
            <Header onSearchSubmit={handleSearchSubmit} />
            <BookDetailsTabs activeTab={activeTab} onTabChange={setActiveTab} />

            <ContentScroll key={activeTab}>
                <BookSection>
                    {livro.capa ? (
                        <BookImageLarge source={{ uri: livro.capa }} resizeMode="cover" />
                    ) : (
                        <BookImageLarge source={require('../../assets/images/image.png')} resizeMode="cover" />
                    )}
                    <BookTitle>{livro.titulo}</BookTitle>
                    <BookAuthor>{livro.autor}</BookAuthor>
                    <TagsContainer>
                        {livro.generos &&
                            (Array.isArray(livro.generos)
                                ? livro.generos.length > 0
                                : Array.from(livro.generos).length > 0) && (
                                <Tag>
                                    <TagText>
                                        Gêneros:{' '}
                                        {(Array.isArray(livro.generos) ? livro.generos : Array.from(livro.generos))
                                            .slice(0, 2)
                                            .join(', ')}
                                    </TagText>
                                </Tag>
                            )}
                        {livro.anoPublicacao && (
                            <Tag>
                                <TagText>Ano: {livro.anoPublicacao}</TagText>
                            </Tag>
                        )}
                    </TagsContainer>
                </BookSection>

                <ContentSection>{renderContent()}</ContentSection>
            </ContentScroll>
        </Container>
    );
}
