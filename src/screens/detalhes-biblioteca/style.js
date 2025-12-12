import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    background-color: #fff;
`;

export const ScrollContent = styled.ScrollView`
    flex: 1;
`;

export const HeaderImage = styled.View`
    width: 100%;
    height: 180px;
    background-color: #004fb0;
    justify-content: flex-end;
    align-items: center;
`;

export const BibliotecaImage = styled.Image`
    width: 90%;
    height: 180px;
    border-radius: 12px;
    margin-bottom: -90px;
`;

export const BibliotecaInfo = styled.View`
    align-items: center;
    margin-top: 100px;
    padding: 0 20px;
    background-color: #fff;
`;

export const BibliotecaName = styled.Text`
    font-size: 20px;
    font-weight: bold;
    color: #002f87;
    text-align: center;
    margin-bottom: 5px;
`;

export const BibliotecaCategory = styled.Text`
    font-size: 14px;
    color: #666;
    text-align: center;
`;

export const MapSection = styled.View`
    width: 100%;
    height: 220px;
    margin: 20px 0;
    padding: 0 20px;
`;

export const MapContainer = styled.View`
    width: 100%;
    height: 100%;
    border-radius: 12px;
    overflow: hidden;
    border-width: 2px;
    border-color: #004fb0;
`;

export const Section = styled.View`
    padding: 0 20px;
    margin-bottom: 20px;
`;

export const SectionTitle = styled.Text`
    font-size: 18px;
    font-weight: bold;
    color: #002f87;
    margin-bottom: 15px;
`;

export const HorarioRow = styled.View`
    flex-direction: row;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom-width: 1px;
    border-bottom-color: #f0f0f0;
`;

export const DiaSemana = styled.Text`
    font-size: 14px;
    font-weight: bold;
    color: #333;
    flex: 1;
`;

export const Horario = styled.Text`
    font-size: 14px;
    color: #666;
    flex: 2;
    text-align: right;
`;

export const LivrosSection = styled.View`
    padding: 0 20px;
    margin-bottom: 30px;
`;

export const LivrosSectionHeader = styled.View`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
`;

export const LivrosSectionTitle = styled.Text`
    font-size: 18px;
    font-weight: bold;
`;

export const NossoAcervo = styled.Text`
    color: #004fb0;
    font-weight: bold;
`;

export const HorizontalScroll = styled.ScrollView.attrs({
    horizontal: true,
    showsHorizontalScrollIndicator: false,
})``;

export const PlaceholderImage = styled.View`
    width: 90%;
    height: 180px;
    border-radius: 12px;
    background-color: #e0e0e0;
    justify-content: center;
    align-items: center;
`;

export const PlaceholderText = styled.Text`
    color: #999;
    font-size: 14px;
`;
