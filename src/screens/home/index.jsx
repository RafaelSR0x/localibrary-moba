import React, { useState, useEffect } from 'react';
import { ScrollView, Alert } from 'react-native';
import Header from '../../components/Header';
import BannerCadastro from '../../components/BannerCadastro';
import CardBook from '../../components/CardBook';
import CardLibrary from '../../components/CardLibrary';
import { listarBibliotecas, buscarDetalheBiblioteca } from '../../api/bibliotecasService';
import { buscarLivrosPopulares } from '../../api/livrosService';
import { Container, SectionTitle, Highlight, GenresRow, GenreButton, GenreText, HorizontalScroll } from './style';

export default function Home({ navigation }) {
    const [bibliotecas, setBibliotecas] = useState([]);
    const [livrosPopulares, setLivrosPopulares] = useState([]);

    useEffect(() => {
        carregarBibliotecas();
        carregarLivrosPopulares();
    }, []);

    const carregarBibliotecas = async () => {
        try {
            console.log('Carregando bibliotecas...');
            const dados = await listarBibliotecas({
                page: 0,
                size: 5,
                sortField: 'nomeFantasia',
                sortDir: 'ASC',
            });
            console.log('Bibliotecas carregadas:', dados);
            setBibliotecas(dados.content || []);
        } catch (error) {
            console.error('ERRO ao carregar bibliotecas na home:', error);
            console.error('Detalhes do erro:', error.response?.data);
        }
    };

    const carregarLivrosPopulares = async () => {
        try {
            console.log('Carregando livros populares...');
            const dados = await buscarLivrosPopulares();
            console.log('Livros populares carregados:', dados);
            setLivrosPopulares(Array.isArray(dados) ? dados.slice(0, 10) : []);
        } catch (error) {
            console.error('ERRO ao carregar livros populares:', error);
            console.error('Detalhes do erro:', error.response?.data);
        }
    };

    const handleBibliotecaPress = async (idBiblioteca) => {
        try {
            // Pegar os dados da lista
            const bibliotecaDaLista = bibliotecas.find((bib) => bib.id === idBiblioteca);

            console.log('Biblioteca da lista (Home):', bibliotecaDaLista);

            // Buscar detalhes da API
            const detalhes = await buscarDetalheBiblioteca(idBiblioteca);

            console.log('Detalhes da API (Home):', detalhes);

            // Mesclar: prioriza API, mas garante dados da lista se faltarem
            const bibliotecaCompleta = {
                ...bibliotecaDaLista,
                ...detalhes,
                // Garantir que latitude/longitude da lista sejam preservados se faltarem na API
                latitude: detalhes.latitude || bibliotecaDaLista?.latitude,
                longitude: detalhes.longitude || bibliotecaDaLista?.longitude,
                horariosFuncionamento: detalhes.horariosFuncionamento || bibliotecaDaLista?.horariosFuncionamento,
            };

            console.log('Biblioteca completa mesclada (Home):', bibliotecaCompleta);

            navigation.navigate('DetalhesBiblioteca', { biblioteca: bibliotecaCompleta });
        } catch (err) {
            console.error('Erro ao carregar detalhes da biblioteca:', err);
            Alert.alert('Erro', 'Não foi possível carregar os detalhes da biblioteca.');
        }
    };

    const handleSearchSubmit = (query) => {
        navigation.navigate('ResultadoBusca', { query });
    };

    return (
        <Container>
            <Header onSearchSubmit={handleSearchSubmit} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <BannerCadastro onPress={() => {}} />
                <SectionTitle>
                    Procure seus gêneros <Highlight>favoritos:</Highlight>
                </SectionTitle>
                <GenresRow>
                    <GenreButton>
                        <GenreText>Romance</GenreText>
                    </GenreButton>
                    <GenreButton>
                        <GenreText>Terror</GenreText>
                    </GenreButton>
                    <GenreButton>
                        <GenreText>Drama</GenreText>
                    </GenreButton>
                    <GenreButton>
                        <GenreText>Romance</GenreText>
                    </GenreButton>
                </GenresRow>
                <SectionTitle>
                    Livros mais <Highlight>populares:</Highlight>
                </SectionTitle>
                <HorizontalScroll>
                    {livrosPopulares.map((livro, idx) => (
                        <CardBook
                            key={livro.id || idx}
                            title={livro.titulo}
                            description={livro.resumo || 'Sem resumo.'}
                            image={
                                livro.imagemCapa ? { uri: livro.imagemCapa } : require('../../assets/images/image.png')
                            }
                            onPress={() => navigation.navigate('DetalhesLivro', { idLivro: livro.id })}
                        />
                    ))}
                </HorizontalScroll>
                <SectionTitle>Bibliotecas:</SectionTitle>
                <HorizontalScroll>
                    {bibliotecas.map((biblioteca) => (
                        <CardLibrary
                            key={biblioteca.id}
                            biblioteca={biblioteca}
                            onPress={() => handleBibliotecaPress(biblioteca.id)}
                        />
                    ))}
                </HorizontalScroll>
                {/* Se quiser exibir buscas recentes, ajuste aqui para consumir da API ou do estado */}
            </ScrollView>
        </Container>
    );
}
