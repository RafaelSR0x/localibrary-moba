import React, { useState, useEffect } from 'react';
import { ActivityIndicator } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import CardBook from '../../components/CardBook';
import { buscarLivrosPopulares } from '../../api/livrosService';
import {
    Container,
    ScrollContent,
    HeaderImage,
    BibliotecaImage,
    BibliotecaInfo,
    BibliotecaName,
    BibliotecaCategory,
    MapSection,
    MapContainer,
    Section,
    SectionTitle,
    HorarioRow,
    DiaSemana,
    Horario,
    LivrosSection,
    LivrosSectionHeader,
    LivrosSectionTitle,
    NossoAcervo,
    HorizontalScroll,
    PlaceholderImage,
    PlaceholderText,
} from './style';

const DIAS_SEMANA_PT = {
    DOMINGO: 'Domingo:',
    SEGUNDA: 'Segunda-Feira:',
    TERCA: 'Terça-Feira:',
    QUARTA: 'Quarta-Feira:',
    QUINTA: 'Quinta-Feira:',
    SEXTA: 'Sexta-Feira:',
    SABADO: 'Sábado:',
    // Fallback com underscores caso a API use esse formato
    SEGUNDA_FEIRA: 'Segunda-Feira:',
    TERCA_FEIRA: 'Terça-Feira:',
    QUARTA_FEIRA: 'Quarta-Feira:',
    QUINTA_FEIRA: 'Quinta-Feira:',
    SEXTA_FEIRA: 'Sexta-Feira:',
};

const formatarCategoria = (categoria) => {
    const categorias = {
        PUBLICA: 'Biblioteca pública',
        PRIVADA: 'Biblioteca privada',
        UNIVERSITARIA: 'Biblioteca universitária',
        ESCOLAR: 'Biblioteca escolar',
    };
    return categorias[categoria] || categoria;
};

const formatarHorario = (horario) => {
    if (horario.fechado) {
        return 'Fechado';
    }

    const formatarHora = (hora) => {
        if (!hora) return '';
        return hora.substring(0, 5);
    };

    return `${formatarHora(horario.horarioAbertura)} - ${formatarHora(horario.horarioFechamento)}`;
};

export default function DetalhesBiblioteca({ route, navigation }) {
    const { biblioteca } = route.params;
    const [livros, setLivros] = useState([]);
    const [loadingLivros, setLoadingLivros] = useState(true);

    useEffect(() => {
        carregarLivros();
        console.log('Biblioteca recebida:', biblioteca);
    }, []);

    const carregarLivros = async () => {
        try {
            setLoadingLivros(true);
            const livrosPopulares = await buscarLivrosPopulares();
            setLivros(livrosPopulares.slice(0, 5));
        } catch (error) {
            console.error('Erro ao carregar livros:', error);
        } finally {
            setLoadingLivros(false);
        }
    };

    const handleLivroPress = (livro) => {
        navigation.navigate('DetalhesLivro', { idLivro: livro.id });
    };

    // Verificar se tem coordenadas (BibliotecaResponseDTO tem latitude/longitude diretas)
    // ou se tem no endereco (BibliotecaDetalhesDTO)
    const latitude = biblioteca.latitude || (biblioteca.endereco && biblioteca.endereco.latitude);
    const longitude = biblioteca.longitude || (biblioteca.endereco && biblioteca.endereco.longitude);

    const mapRegion =
        latitude && longitude
            ? {
                  latitude: parseFloat(latitude),
                  longitude: parseFloat(longitude),
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
              }
            : null;

    console.log('Map Region:', mapRegion);
    console.log('Horarios:', biblioteca.horariosFuncionamento);

    return (
        <Container>
            <Header />
            <ScrollContent>
                <HeaderImage>
                    {biblioteca.fotoBiblioteca ? (
                        <BibliotecaImage source={{ uri: biblioteca.fotoBiblioteca }} />
                    ) : (
                        <PlaceholderImage>
                            <Ionicons name="library-outline" size={48} color="#999" />
                            <PlaceholderText>Sem imagem</PlaceholderText>
                        </PlaceholderImage>
                    )}
                </HeaderImage>

                <BibliotecaInfo>
                    <BibliotecaName>{biblioteca.nomeFantasia}</BibliotecaName>
                    <BibliotecaCategory>{formatarCategoria(biblioteca.categoria)}</BibliotecaCategory>
                </BibliotecaInfo>

                {mapRegion && (
                    <MapSection>
                        <MapContainer>
                            <MapView
                                provider={PROVIDER_GOOGLE}
                                style={{ flex: 1 }}
                                region={mapRegion}
                                scrollEnabled={false}
                                zoomEnabled={false}
                                pitchEnabled={false}
                                rotateEnabled={false}
                            >
                                <Marker
                                    coordinate={{
                                        latitude: mapRegion.latitude,
                                        longitude: mapRegion.longitude,
                                    }}
                                    pinColor="#004fb0"
                                />
                            </MapView>
                        </MapContainer>
                    </MapSection>
                )}

                {biblioteca.horariosFuncionamento && biblioteca.horariosFuncionamento.length > 0 && (
                    <Section>
                        <SectionTitle>Horário de funcionamento:</SectionTitle>
                        {biblioteca.horariosFuncionamento.map((horario, index) => {
                            console.log('Horario item:', horario);
                            return (
                                <HorarioRow key={index}>
                                    <DiaSemana>{DIAS_SEMANA_PT[horario.diaSemana] || horario.diaSemana}</DiaSemana>
                                    <Horario>{formatarHorario(horario)}</Horario>
                                </HorarioRow>
                            );
                        })}
                    </Section>
                )}

                <LivrosSection>
                    <LivrosSectionHeader>
                        <LivrosSectionTitle>
                            <NossoAcervo>Nosso Acervo:</NossoAcervo>
                        </LivrosSectionTitle>
                    </LivrosSectionHeader>

                    {loadingLivros ? (
                        <ActivityIndicator size="small" color="#004fb0" />
                    ) : (
                        <HorizontalScroll>
                            {livros.map((livro) => (
                                <CardBook
                                    key={livro.id}
                                    title={livro.titulo}
                                    description="Lorem Ipsum is simply dummy text of the printing and..."
                                    image={{ uri: livro.capa }}
                                    onPress={() => handleLivroPress(livro)}
                                />
                            ))}
                        </HorizontalScroll>
                    )}
                </LivrosSection>
            </ScrollContent>
        </Container>
    );
}
