import React from 'react';
import styled from 'styled-components/native';
import { Modal, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function MenuHamburguer({ visible, onClose }) {
    const navigation = useNavigation();
    const slideAnim = React.useRef(new Animated.Value(300)).current;

    React.useEffect(() => {
        if (visible) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: 300,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    return (
        <Modal visible={!!visible} transparent={true} animationType="none" onRequestClose={onClose}>
            <Overlay onPress={onClose}>
                <MenuContainer
                    style={{ transform: [{ translateX: slideAnim }] }}
                    onStartShouldSetResponder={() => true}
                >
                    <Header>
                        <CloseButton onPress={onClose}>
                            <Ionicons name="close" size={32} color="#002F87" />
                        </CloseButton>
                        <LogoContainer>
                            <Logo source={require('../assets/images/logo.png')} />
                            <AppName>LocaLibrary</AppName>
                        </LogoContainer>
                    </Header>

                    <MenuItems>
                        <MenuItem
                            onPress={() => {
                                onClose();
                                navigation.navigate('Home');
                            }}
                        >
                            <Ionicons name="home-outline" size={24} color="#002F87" />
                            <MenuText>Home</MenuText>
                        </MenuItem>

                        <MenuItem
                            onPress={() => {
                                onClose();
                                navigation.navigate('Mapa');
                            }}
                        >
                            <Ionicons name="map" size={24} color="#002F87" />
                            <MenuText>Mapa</MenuText>
                        </MenuItem>

                        <MenuItem
                            onPress={() => {
                                onClose();
                                navigation.navigate('Bibliotecas');
                            }}
                        >
                            <Ionicons name="library" size={24} color="#002F87" />
                            <MenuText>Bibliotecas</MenuText>
                        </MenuItem>

                        <MenuItem
                            onPress={() => {
                                onClose();
                                navigation.navigate('ResultadoBusca', { showAll: true });
                            }}
                        >
                            <Ionicons name="book-outline" size={24} color="#002F87" />
                            <MenuText>Livros</MenuText>
                        </MenuItem>
                    </MenuItems>

                    <Footer>
                        <FooterText>Versão 1.0.0</FooterText>
                    </Footer>
                </MenuContainer>
            </Overlay>
        </Modal>
    );
}

const Overlay = styled.Pressable`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.5);
`;

const MenuContainer = styled(Animated.View)`
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 280px;
    background-color: #fff;
`;

const Header = styled.View`
    padding: 20px;
    padding-top: 10px;
    background-color: #f5f5f5;
    border-bottom-width: 1px;
    border-bottom-color: #e0e0e0;
`;

const CloseButton = styled.TouchableOpacity`
    align-self: flex-start;
    margin-bottom: 10px;
`;

const LogoContainer = styled.View`
    flex-direction: row;
    align-items: center;
    margin-top: 30px;
`;

const Logo = styled.Image`
    width: 40px;
    height: 40px;
    margin-right: 12px;
`;

const AppName = styled.Text`
    font-size: 22px;
    font-weight: bold;
    color: #002f87;
`;

const MenuItems = styled.ScrollView`
    flex: 1;
    padding: 20px 0;
`;

const MenuItem = styled.TouchableOpacity`
    flex-direction: row;
    align-items: center;
    padding: 15px 20px;
    border-bottom-width: 1px;
    border-bottom-color: #f0f0f0;
`;

const MenuText = styled.Text`
    font-size: 16px;
    color: #333;
    margin-left: 15px;
    font-weight: 500;
`;

const MenuDivider = styled.View`
    height: 1px;
    background-color: #e0e0e0;
    margin: 10px 20px;
`;

const Footer = styled.View`
    padding: 15px;
    border-top-width: 1px;
    border-top-color: #e0e0e0;
    align-items: center;
`;

const FooterText = styled.Text`
    font-size: 12px;
    color: #999;
`;
