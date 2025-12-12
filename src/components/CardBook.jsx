import React from 'react';
import styled from 'styled-components/native';
import Image from '../assets/images/image.png';

export default function CardBook({ title, description, image, onPress }) {
    return (
        <CardContainer>
            <BookImage source={image} resizeMode="cover" />
            <InfoContainer>
                <BookTitle numberOfLines={1}>{title}</BookTitle>
                <BookDescription numberOfLines={3}>{description}</BookDescription>
                <LearnMoreButton onPress={onPress}>
                    <ButtonText>Saiba mais</ButtonText>
                </LearnMoreButton>
            </InfoContainer>
        </CardContainer>
    );
}

const CardContainer = styled.View`
    width: 170px;
    background-color: #fff;
    border-radius: 12px;
    overflow: hidden;
    margin-right: 15px;
    align-items: center;
    padding: 5px;
`;

const BookImage = styled.Image`
    /* width: 100%;
    height: 180px;
    background-color: #f0f0f0; */
`;

const InfoContainer = styled.View`
    width: 100%;
    padding: 12px;
    text-align: left;
`;

const BookTitle = styled.Text`
    font-size: 16px;
    font-weight: bold;
    color: #333;
    margin-bottom: 6px;
`;

const BookDescription = styled.Text`
    font-size: 12px;
    color: #666;
    line-height: 16px;
    margin-bottom: 12px;
`;

const LearnMoreButton = styled.TouchableOpacity`
    background-color: #8a8bc5;
    padding: 10px;
    border-radius: 8px;
    align-items: center;
`;

const ButtonText = styled.Text`
    color: #fff;
    font-size: 14px;
    font-weight: 600;
`;
