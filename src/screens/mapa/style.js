import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    background-color: #fff;
`;

export const MapContainer = styled.View`
    flex: 1;
    position: relative;
`;

export const FilterContainer = styled.View`
    position: absolute;
    top: 20px;
    right: 15px;
    z-index: 10;
`;

export const FilterButton = styled.TouchableOpacity`
    background-color: #fff;
    padding: 12px 20px;
    border-radius: 20px;
    flex-direction: row;
    align-items: center;
`;

export const FilterText = styled.Text`
    font-size: 14px;
    color: #002f87;
    font-weight: 500;
    margin-right: 5px;
`;

export const FilterModal = styled.Modal``;

export const FilterOverlay = styled.TouchableOpacity`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.5);
    justify-content: center;
    align-items: center;
`;

export const FilterContent = styled.View`
    background-color: #fff;
    border-radius: 12px;
    padding: 20px;
    width: 80%;
    max-width: 300px;
`;

export const FilterTitle = styled.Text`
    font-size: 18px;
    font-weight: bold;
    color: #002f87;
    margin-bottom: 15px;
    text-align: center;
`;

export const FilterOption = styled.TouchableOpacity`
    padding: 15px;
    border-bottom-width: 1px;
    border-bottom-color: #f0f0f0;
`;

export const FilterOptionText = styled.Text`
    font-size: 16px;
    color: ${(props) => (props.selected ? '#002f87' : '#333')};
    font-weight: ${(props) => (props.selected ? 'bold' : 'normal')};
`;

export const CalloutCard = styled.View`
    width: 200px;
    padding: 10px;
`;

export const CalloutTitle = styled.Text`
    font-size: 14px;
    font-weight: bold;
    color: #002f87;
    margin-bottom: 5px;
`;

export const CalloutAddress = styled.Text`
    font-size: 12px;
    color: #666;
    margin-bottom: 8px;
`;

export const CalloutButton = styled.TouchableOpacity`
    background-color: #8b5fbf;
    padding: 8px 12px;
    border-radius: 6px;
    align-items: center;
`;

export const CalloutButtonText = styled.Text`
    color: #fff;
    font-size: 12px;
    font-weight: bold;
`;

export const LoadingContainer = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
    background-color: #f5f5f5;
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
    padding: 20px;
    background-color: #f5f5f5;
`;

export const ErrorText = styled.Text`
    font-size: 16px;
    color: #666;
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
