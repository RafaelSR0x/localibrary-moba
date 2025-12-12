import React, { useState, useEffect } from 'react';
import {
    ActivityIndicator,
    Modal,
    Alert,
    Platform,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Pressable,
} from 'react-native';
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import { listarBibliotecas, buscarDetalheBiblioteca } from '../../api/bibliotecasService';
import {
    Container,
    MapContainer,
    FilterContainer,
    FilterButton,
    FilterText,
    FilterOverlay,
    FilterContent,
    FilterTitle,
    FilterOption,
    FilterOptionText,
    LoadingContainer,
    LoadingText,
    ErrorContainer,
    ErrorText,
    RetryButton,
    RetryButtonText,
} from './style';

// Categorias disponíveis baseadas no enum da API
const CATEGORIAS = [
    { id: 'TODOS', label: 'Todos os tipos' },
    { id: 'PUBLICA', label: 'Pública' },
    { id: 'PRIVADA', label: 'Privada' },
    { id: 'UNIVERSITARIA', label: 'Universitária' },
    { id: 'ESCOLAR', label: 'Escolar' },
];

// Cores dos marcadores por categoria
const CATEGORIA_COLORS = {
    PUBLICA: '#004fb0',
    PRIVADA: '#8b5fbf',
    UNIVERSITARIA: '#ffc107',
    ESCOLAR: '#4caf50',
};

// Região inicial: São Paulo centro
const SAO_PAULO_REGION = {
    latitude: -23.5505,
    longitude: -46.6333,
    latitudeDelta: 0.3,
    longitudeDelta: 0.3,
};

// Estilos para os callouts (precisam ser nativos, não styled-components)
const calloutStyles = StyleSheet.create({
    card: {
        width: 220,
        padding: 12,
        backgroundColor: 'white',
        borderRadius: 8,
    },
    title: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#002f87',
        marginBottom: 6,
    },
    address: {
        fontSize: 13,
        color: '#666',
        marginBottom: 10,
        lineHeight: 18,
    },
    button: {
        backgroundColor: '#8b5fbf',
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: 'bold',
    },
});

export default function Mapa({ navigation }) {
    const [bibliotecas, setBibliotecas] = useState([]);
    const [filteredBibliotecas, setFilteredBibliotecas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userLocation, setUserLocation] = useState(null);
    const [selectedCategoria, setSelectedCategoria] = useState('TODOS');
    const [filterModalVisible, setFilterModalVisible] = useState(false);

    useEffect(() => {
        requestLocationPermission();
        loadBibliotecas();
    }, []);

    useEffect(() => {
        filterBibliotecasByCategoria();
    }, [selectedCategoria, bibliotecas]);

    const requestLocationPermission = async () => {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status === 'granted') {
                const location = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });

                setUserLocation({
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                });
            } else {
                Alert.alert(
                    'Permissão de localização',
                    'Para uma melhor experiência, permita o acesso à sua localização.',
                    [{ text: 'OK' }]
                );
            }
        } catch (error) {
            console.error('Erro ao obter localização:', error);
        }
    };

    const loadBibliotecas = async () => {
        try {
            setLoading(true);
            setError(null);

            let allBibliotecas = [];
            let currentPage = 0;
            let totalPages = 1;
            const pageSize = 50; // Carregar em lotes menores

            // Carregar bibliotecas em páginas para evitar timeout
            while (currentPage < totalPages) {
                const response = await listarBibliotecas({
                    page: currentPage,
                    size: pageSize,
                    sortField: 'nomeFantasia',
                    sortDir: 'ASC',
                });

                allBibliotecas = [...allBibliotecas, ...response.content];
                totalPages = response.totalPages;
                currentPage++;

                // Limite de segurança para evitar loop infinito
                if (currentPage > 100) break;
            }

            // Filtrar apenas bibliotecas com coordenadas válidas
            const bibliotecasComCoordenadas = allBibliotecas.filter((bib) => bib.latitude && bib.longitude);

            setBibliotecas(bibliotecasComCoordenadas);
            setFilteredBibliotecas(bibliotecasComCoordenadas);
        } catch (err) {
            console.error('Erro ao carregar bibliotecas:', err);
            setError('Não foi possível carregar as bibliotecas. Verifique sua conexão e tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const filterBibliotecasByCategoria = () => {
        console.log('Filtrando por categoria:', selectedCategoria);
        console.log('Total de bibliotecas:', bibliotecas.length);

        if (selectedCategoria === 'TODOS') {
            setFilteredBibliotecas(bibliotecas);
        } else {
            const filtered = bibliotecas.filter((bib) => bib.categoria === selectedCategoria);
            console.log('Bibliotecas filtradas:', filtered.length);
            setFilteredBibliotecas(filtered);
        }
    };

    const handleCategoriaSelect = (categoriaId) => {
        console.log('Categoria selecionada:', categoriaId);
        setSelectedCategoria(categoriaId);
        setFilterModalVisible(false);
    };

    const getMarkerColor = (categoria) => {
        return CATEGORIA_COLORS[categoria] || '#004fb0';
    };

    const handleMarkerPress = (biblioteca) => {
        // Você pode adicionar lógica adicional aqui se necessário
    };

    const handleVerDetalhes = async (bibliotecaId) => {
        try {
            const biblioteca = filteredBibliotecas.find((bib) => bib.id === bibliotecaId);
            if (biblioteca) {
                // Tentar buscar detalhes e mesclar com dados da lista
                try {
                    const detalhes = await buscarDetalheBiblioteca(bibliotecaId);
                    const bibliotecaCompleta = {
                        ...detalhes,
                        latitude: biblioteca.latitude,
                        longitude: biblioteca.longitude,
                        horariosFuncionamento: biblioteca.horariosFuncionamento,
                    };
                    navigation.navigate('DetalhesBiblioteca', { biblioteca: bibliotecaCompleta });
                } catch (err) {
                    // Se falhar, usar dados da lista
                    navigation.navigate('DetalhesBiblioteca', { biblioteca });
                }
            }
        } catch (error) {
            console.error('Erro ao buscar detalhes:', error);
            Alert.alert('Erro', 'Não foi possível carregar os detalhes da biblioteca.');
        }
    };

    if (loading) {
        return (
            <Container>
                <Header />
                <LoadingContainer>
                    <ActivityIndicator size="large" color="#004fb0" />
                    <LoadingText>Carregando bibliotecas...</LoadingText>
                </LoadingContainer>
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <Header />
                <ErrorContainer>
                    <Ionicons name="alert-circle-outline" size={64} color="#ff4444" />
                    <ErrorText>{error}</ErrorText>
                    <RetryButton onPress={loadBibliotecas}>
                        <RetryButtonText>Tentar Novamente</RetryButtonText>
                    </RetryButton>
                </ErrorContainer>
            </Container>
        );
    }

    const selectedCategoriaLabel = CATEGORIAS.find((cat) => cat.id === selectedCategoria)?.label || 'Todos os tipos';

    return (
        <Container>
            <Header />
            <MapContainer>
                <MapView
                    provider={PROVIDER_GOOGLE}
                    style={{ flex: 1 }}
                    initialRegion={SAO_PAULO_REGION}
                    showsUserLocation={true}
                    showsMyLocationButton={true}
                    showsCompass={true}
                    toolbarEnabled={false}
                >
                    {/* Marcadores das bibliotecas */}
                    {filteredBibliotecas.map((biblioteca) => (
                        <Marker
                            key={biblioteca.id}
                            coordinate={{
                                latitude: parseFloat(biblioteca.latitude),
                                longitude: parseFloat(biblioteca.longitude),
                            }}
                            pinColor={getMarkerColor(biblioteca.categoria)}
                            title={biblioteca.nomeFantasia}
                            description={`${biblioteca.logradouro}, ${biblioteca.numero} - ${biblioteca.bairro}`}
                            onCalloutPress={() => handleVerDetalhes(biblioteca.id)}
                        />
                    ))}
                </MapView>

                {/* Botão de filtro */}
                <FilterContainer>
                    <FilterButton onPress={() => setFilterModalVisible(true)}>
                        <FilterText>{selectedCategoriaLabel}</FilterText>
                        <Ionicons name="chevron-down" size={16} color="#002f87" />
                    </FilterButton>
                </FilterContainer>
            </MapContainer>

            {/* Modal de filtro */}
            <Modal
                visible={filterModalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setFilterModalVisible(false)}
            >
                <Pressable
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                    onPress={() => setFilterModalVisible(false)}
                >
                    <Pressable
                        style={{
                            backgroundColor: 'white',
                            borderRadius: 12,
                            padding: 16,
                            width: '80%',
                            maxWidth: 300,
                        }}
                        onPress={(e) => e.stopPropagation()}
                    >
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#002f87', marginBottom: 16 }}>
                            Filtrar por categoria
                        </Text>
                        {CATEGORIAS.map((categoria) => (
                            <Pressable
                                key={categoria.id}
                                onPress={() => handleCategoriaSelect(categoria.id)}
                                style={({ pressed }) => ({
                                    paddingVertical: 12,
                                    paddingHorizontal: 16,
                                    borderRadius: 8,
                                    backgroundColor: pressed ? '#f0f0f0' : 'white',
                                    marginBottom: 8,
                                })}
                            >
                                <Text
                                    style={{
                                        fontSize: 16,
                                        color: selectedCategoria === categoria.id ? '#002f87' : '#333',
                                        fontWeight: selectedCategoria === categoria.id ? 'bold' : 'normal',
                                    }}
                                >
                                    {categoria.label}
                                </Text>
                            </Pressable>
                        ))}
                    </Pressable>
                </Pressable>
            </Modal>
        </Container>
    );
}
