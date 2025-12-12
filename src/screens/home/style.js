import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    background-color: #fff;
`;

export const SectionTitle = styled.Text`
    font-size: 18px;
    font-family: 'Volkhov-Bold';
    margin: 18px 0 8px 18px;
`;

export const Highlight = styled.Text`
    color: #002f87;
    font-family: 'Volkhov-Bold';
    font-weight: bold;
`;

export const GenresRow = styled.View`
    flex-direction: row;
    margin-left: 18px;
    margin-bottom: 10px;
`;

export const GenreButton = styled.TouchableOpacity`
    background: #8a8bc5;
    border-radius: 8px;
    padding: 8px 18px;
    margin-right: 10px;
`;

export const GenreText = styled.Text`
    color: #fff;
    font-family: 'Playfair-Display-Regular';
    font-size: 15px;
`;

export const HorizontalScroll = styled.ScrollView.attrs({ horizontal: true, showsHorizontalScrollIndicator: false })`
    padding-left: 18px;
`;
