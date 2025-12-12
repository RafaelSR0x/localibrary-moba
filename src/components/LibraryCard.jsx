import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import styled from 'styled-components/native';

const styles = StyleSheet.create({
    cardContent: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
});

export default function LibraryCard({ biblioteca, onPress }) {
    const nome = biblioteca?.nomeFantasia || 'Biblioteca';
    const logradouro = biblioteca?.logradouro;
    const numero = biblioteca?.numero;
    const bairro = biblioteca?.bairro;
    const horarios = biblioteca?.horariosFuncionamento;

    // Formatar endereço
    const enderecoTexto =
        logradouro && numero ? `${logradouro}, ${numero} - ${bairro || ''}` : bairro || 'Endereço não disponível';

    // Formatar horários de funcionamento
    const formatarHorarios = () => {
        if (!horarios || horarios.length === 0) {
            return 'Horário não informado';
        }

        // Filtrar apenas dias não fechados
        const diasAbertos = horarios.filter((h) => !h.fechado);

        if (diasAbertos.length === 0) {
            return 'Fechado';
        }

        // Pegar o primeiro horário como exemplo (pode ser expandido depois)
        const primeiro = diasAbertos[0];
        const abertura = primeiro.horarioAbertura?.substring(0, 5) || '00:00';
        const fechamento = primeiro.horarioFechamento?.substring(0, 5) || '00:00';

        return `${abertura} - ${fechamento}`;
    };

    const horarioTexto = formatarHorarios();

    return (
        <CardContainer>
            <CardContent style={styles.cardContent}>
                <LibraryImage source={require('../assets/images/logo.png')} />
                <InfoArea>
                    <LibraryName numberOfLines={2}>{nome}</LibraryName>
                    <LocationInfo numberOfLines={1}>
                        <LocationIcon>📍</LocationIcon>
                        {enderecoTexto}
                    </LocationInfo>
                    <ScheduleLabel>Horário de funcionamento:</ScheduleLabel>
                    <ScheduleInfo numberOfLines={1}>{horarioTexto}</ScheduleInfo>
                </InfoArea>
                <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
                    <ActionButton>
                        <ActionText>View Details</ActionText>
                    </ActionButton>
                </TouchableOpacity>
            </CardContent>
        </CardContainer>
    );
}

const CardContainer = styled.View`
    margin-bottom: 16px;
    padding: 0 5px;
`;

const CardContent = styled.View`
    flex-direction: row;
    background-color: #fff;
    border-radius: 12px;
    padding: 12px;
    gap: 12px;
    align-items: center;
    overflow: hidden;
`;

const LibraryImage = styled.Image`
    width: 100px;
    height: 100px;
    border-radius: 8px;
`;

const InfoArea = styled.View`
    flex: 1;
    padding: 0;
    justify-content: flex-start;
`;

const LibraryName = styled.Text`
    font-size: 16px;
    font-weight: 700;
    color: #333;
    margin-bottom: 8px;
`;

const LocationInfo = styled.Text`
    font-size: 13px;
    color: #666;
    margin-bottom: 10px;
    flex-direction: row;
    align-items: center;
`;

const LocationIcon = styled.Text`
    margin-right: 4px;
    font-size: 13px;
`;

const ScheduleLabel = styled.Text`
    font-size: 12px;
    color: #666;
    font-weight: 600;
    margin-bottom: 4px;
`;

const ScheduleInfo = styled.Text`
    font-size: 12px;
    color: #666;
    margin-bottom: 12px;
`;

const ActionButton = styled.View`
    background-color: #8b5fbf;
    padding: 10px 14px;
    border-radius: 8px;
    justify-content: center;
    align-items: center;
    margin-top: 0;
`;

const ActionText = styled.Text`
    color: #fff;
    font-size: 13px;
    font-weight: bold;
`;
