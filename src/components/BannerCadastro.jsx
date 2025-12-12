import React from 'react';
import styled from 'styled-components/native';
import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function BannerCadastro({ onPress }) {
  return (
    <BannerContainer>
      <Nuvem1 source={require('../assets/images/nuvens.png')} resizeMode="contain" />
      <Nuvem2 source={require('../assets/images/nuvens.png')} resizeMode="contain" />
      <Nuvem3 source={require('../assets/images/nuvens.png')} resizeMode="contain" />
      <Chao source={require('../assets/images/chão.png')} resizeMode="stretch" />
      <Arvore source={require('../assets/images/arvore.png')} resizeMode="contain" />
      <Moca source={require('../assets/images/moça-lendo.png')} resizeMode="contain" />
      <ButtonStackContainer>
        <ButtonFundo source={require('../assets/images/img-fundo-faça-cadastro.png')} resizeMode="stretch">
          <ButtonTextContainer onPress={onPress} activeOpacity={0.8}>
            <ButtonText>Primeira vez no Loca?</ButtonText>
            <ButtonSubText>Faça seu cadastro!</ButtonSubText>
          </ButtonTextContainer>
        </ButtonFundo>
      </ButtonStackContainer>
    </BannerContainer>
  );
}

const BannerContainer = styled.View`
  width: 100%;
  height: ${Math.round(width * 0.62)}px;
  background-color: #DFE5F1;
  overflow: hidden;
  position: relative;
`;

const Nuvem1 = styled.Image`
  position: absolute;
  left: 30px;
  top: 28px;
  width: 90px;
  height: 38px;
  opacity: 0.8;
`;
const Nuvem2 = styled.Image`
  position: absolute;
  left: 180px;
  top: 60px;
  width: 110px;
  height: 40px;
  opacity: 0.8;
`;
const Nuvem3 = styled.Image`
  position: absolute;
  right: 30px;
  top: 55px;
  width: 90px;
  height: 38px;
  opacity: 0.8;
`;

const Chao = styled.Image`
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 80px;
`;

const Arvore = styled.Image`
  position: absolute;
  left: 0;
  bottom: 32px;
  width: 150px;
  height: 180px;
`;

const Moca = styled.Image`
  position: absolute;
  left: 60px;
  bottom: 12px;
  width: 80px;
  height: 100px;
`;

const ButtonStackContainer = styled.View`
  position: absolute;
  right: 40px;
  top: 110px;
  width: 240px;
  height: 70px;
  justify-content: center;
  align-items: center;
`;

const ButtonFundo = styled.ImageBackground`
  width: 240px;
  height: 70px;
  justify-content: center;
  align-items: center;
`;

const ButtonTextContainer = styled.TouchableOpacity`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
`;

const ButtonText = styled.Text`
  font-family: 'Volkhov-Bold';
  font-size: 13px;
  color: #222;
  font-weight: bold;
  margin-bottom: 5px;
`;

const ButtonSubText = styled.Text`
  font-family: 'PlayfairDisplay-Regular';
  font-size: 15px;
  color: #fff;
  font-weight: bold;
  margin-top: 2px;
`;
