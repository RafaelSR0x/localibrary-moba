import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    background-color: #004fb0;
`;

export const ContentScroll = styled.ScrollView`
    /* flex: 1; */
    background-color: #fff;
`;

export const BookSection = styled.View`
    align-items: center;
    padding: 15px;
    background-color: #004fb0;
`;

export const BookImageLarge = styled.Image`
    width: 120px;
    height: 180px;
    border-radius: 10px;
    margin-bottom: 10px;
`;

export const BookTitle = styled.Text`
    font-size: 18px;
    font-weight: bold;
    color: #fff;
    text-align: center;
    margin-bottom: 3px;
`;

export const BookAuthor = styled.Text`
    font-size: 13px;
    color: #ffd700;
    text-align: center;
    margin-bottom: 10px;
    font-style: italic;
`;

export const TagsContainer = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 10px;
`;

export const Tag = styled.View`
    background-color: #ffd700;
    padding: 6px 12px;
    border-radius: 15px;
`;

export const TagText = styled.Text`
    color: #000;
    font-size: 12px;
    font-weight: 500;
`;

export const ContentSection = styled.View`
    padding: 20px 15px;
`;

export const Section = styled.View`
    margin-bottom: 20px;
`;

export const SectionTitle = styled.Text`
    font-size: 18px;
    font-weight: bold;
    color: #333;
    margin-bottom: 15px;
`;

// Geral Tab Styles
export const BibliotecaCard = styled.View`
    flex-direction: row;
    align-items: center;
    background-color: #f5f5f5;
    padding: 15px;
    border-radius: 10px;
    margin-bottom: 10px;
`;

export const BibliotecaImage = styled.Image`
    width: 60px;
    height: 60px;
    border-radius: 5px;
    margin-right: 15px;
`;

export const BibliotecaInfo = styled.View`
    flex: 1;
`;

export const BibliotecaNome = styled.Text`
    font-size: 16px;
    font-weight: bold;
    color: #333;
    margin-bottom: 5px;
`;

export const BibliotecaStatus = styled.Text`
    font-size: 14px;
    color: #666;
`;

export const BibliotecaEndereco = styled.Text`
    font-size: 13px;
    color: #666;
    margin-bottom: 3px;
`;

export const BibliotecaTelefone = styled.Text`
    font-size: 13px;
    color: #004fb0;
    font-weight: 500;
`;

export const EmptyMessage = styled.Text`
    font-size: 14px;
    color: #999;
    text-align: center;
    padding: 20px;
    font-style: italic;
`;

export const ReserveButton = styled.TouchableOpacity`
    background-color: #8a8bc5;
    padding: 10px 20px;
    border-radius: 8px;
`;

export const ReserveButtonText = styled.Text`
    color: #fff;
    font-size: 14px;
    font-weight: bold;
`;

// Autor Tab Styles
export const AuthorSection = styled.View`
    flex-direction: row;
    align-items: center;
    margin-bottom: 20px;
    padding: 0 15px;
`;

export const AuthorImage = styled.Image`
    width: 60px;
    height: 60px;
    border-radius: 30px;
    margin-right: 15px;
    flex-shrink: 0;
`;

export const AuthorName = styled.Text`
    font-size: 20px;
    font-weight: bold;
    color: #333;
    flex: 1;
`;

export const BiographySection = styled.View`
    margin-bottom: 25px;
    padding: 0 15px;
    max-height: 50px;
`;

export const BiographyText = styled.Text`
    font-size: 14px;
    color: #666;
    line-height: 20px;
    text-align: justify;
`;

export const ReadMoreButton = styled.TouchableOpacity`
    margin-top: 10px;
    align-items: center;
`;

export const ReadMoreText = styled.Text`
    color: #004fb0;
    font-size: 14px;
    font-weight: bold;
`;

// Sinopse Tab Styles
export const SinopseSection = styled.View`
    margin-bottom: 25px;
`;

export const SinopseText = styled.Text`
    font-size: 14px;
    color: #666;
    line-height: 22px;
    text-align: justify;
`;

// Informações Tab Styles
export const InfoSection = styled.View`
    margin-bottom: 25px;
`;

export const InfoRow = styled.View`
    margin-bottom: 12px;
`;

export const InfoLabel = styled.Text`
    font-size: 14px;
    font-weight: bold;
    color: #333;
    margin-bottom: 4px;
`;

export const InfoValue = styled.Text`
    font-size: 14px;
    color: #666;
    line-height: 20px;
    padding-left: 10px;
`;

// Loading and Error States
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
