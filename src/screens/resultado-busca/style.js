import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    background-color: #fff;
`;

export const ContentScroll = styled.ScrollView`
    flex: 1;
    background-color: #fff;
`;

export const ResultsContainer = styled.View`
    padding: 20px 15px;
`;

export const ResultsHeader = styled.View`
    margin-bottom: 20px;
`;

export const ResultsCount = styled.Text`
    font-size: 16px;
    font-weight: bold;
    color: #002f87;
    font-family: 'Volkhov-Bold';
`;

export const ResultsGrid = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 10px;
`;

export const EmptyMessage = styled.Text`
    font-size: 16px;
    color: #999;
    text-align: center;
    margin-top: 40px;
    font-family: 'Volkhov-Regular';
`;

export const LoadingContainer = styled.View`
    justify-content: center;
    align-items: center;
    margin-top: 50px;
`;

export const LoadingText = styled.Text`
    font-size: 14px;
    color: #666;
    margin-top: 15px;
    font-family: 'Volkhov-Regular';
`;
