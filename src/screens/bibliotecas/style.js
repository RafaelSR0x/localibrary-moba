import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    background-color: #f5f5f5;
`;

export const TabsContainer = styled.View`
    flex-direction: row;
    padding: 10px 15px;
    background-color: #fff;
    gap: 10px;
`;

export const TabButton = styled.TouchableOpacity`
    flex: 1;
    padding: 8px 12px;
    border-radius: 20px;
    background-color: ${(props) => (props.active ? '#ffc107' : '#e0e0e0')};
    align-items: center;
    justify-content: center;
`;

export const TabButtonText = styled.Text`
    font-size: 13px;
    font-weight: ${(props) => (props.active ? '600' : '500')};
    color: ${(props) => (props.active ? '#333' : '#666')};
`;

export const ListContainer = styled.View`
    flex: 1;
    padding: 10px;
`;

export const LoadingContainer = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
    background-color: #fff;
`;

export const LoadingText = styled.Text`
    margin-top: 15px;
    font-size: 16px;
    color: #004fb0;
`;

export const ErrorContainer = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
    background-color: #fff;
    padding: 20px;
`;

export const ErrorText = styled.Text`
    font-size: 16px;
    color: #ff4444;
    text-align: center;
    margin-bottom: 20px;
`;

export const RetryButton = styled.TouchableOpacity`
    background-color: #004fb0;
    padding: 12px 24px;
    border-radius: 8px;
`;

export const RetryButtonText = styled.Text`
    color: #fff;
    font-size: 16px;
    font-weight: bold;
`;

export const LoadingMoreContainer = styled.View`
    padding: 20px;
    align-items: center;
`;
