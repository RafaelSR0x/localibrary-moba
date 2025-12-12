import React from 'react';
import styled from 'styled-components/native';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    cardShadow: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
});

export default function CardLibrary({ biblioteca, onPress }) {
    const nome = biblioteca?.nomeFantasia || 'Biblioteca';
    const categoria = biblioteca?.categoria || 'Pública';

    // Descrição da biblioteca
    const descricao = 'Lorem Ipsum is simply dummy text of the printing and...';

    const handlePress = () => {
        if (onPress) {
            onPress(biblioteca?.id);
        }
    };

    return (
        <CardContainer>
            <LibraryImage source={require('../assets/images/logo.png')} resizeMode="cover" />
            <InfoContainer>
                <LibraryTitle numberOfLines={2}>{nome}</LibraryTitle>
                <DescriptionText numberOfLines={3}>{descricao}</DescriptionText>
                <ViewButton onPress={handlePress}>
                    <ButtonText>Details</ButtonText>
                </ViewButton>
            </InfoContainer>
        </CardContainer>
    );
}

const CardContainer = styled.View`
    width: 280px;
    background-color: #fff;
    border-radius: 12px;
    margin-right: 15px;
    padding: 5px;
`;

const LibraryImage = styled.Image`
    width: 100%;
    height: 140px;
    background-color: #f0f0f0;
`;

const InfoContainer = styled.View`
    width: 100%;
    padding: 15px;
`;

const LibraryTitle = styled.Text`
    font-size: 18px;
    font-weight: bold;
    color: #000;
    margin-bottom: 10px;
`;

const DescriptionText = styled.Text`
    font-size: 13px;
    color: #666;
    line-height: 18px;
    margin-bottom: 15px;
`;

const ViewButton = styled.TouchableOpacity`
    background-color: #838cc4;
    padding: 12px;
    border-radius: 8px;
    align-items: center;
`;

const ButtonText = styled.Text`
    color: #fff;
    font-size: 13px;
    font-weight: 600;
`;
