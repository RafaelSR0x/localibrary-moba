import React, { useEffect, useState } from 'react';
import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MenuHamburger from './MenuHamburger';

export default function Header({ onSearchChange, onSearchSubmit, searchPlaceholder, searchValue = '' }) {
    const navigation = useNavigation();
    const [menuVisible, setMenuVisible] = useState(false);
    const [query, setQuery] = useState(searchValue);

    useEffect(() => {
        setQuery(searchValue);
    }, [searchValue]);

    const handleChange = (text) => {
        setQuery(text);
        onSearchChange?.(text);
    };

    const handleSubmit = () => {
        onSearchSubmit?.(query.trim());
    };

    const handleLogoPress = () => {
        navigation.navigate('Home');
    };

    return (
        <>
            <Container>
                <LogoButton onPress={handleLogoPress}>
                    <LeftLogo source={require('../assets/images/logo.png')} />
                </LogoButton>

                <SearchBar>
                    <SearchInput
                        value={query}
                        onChangeText={handleChange}
                        onSubmitEditing={handleSubmit}
                        placeholder={searchPlaceholder || 'Pesquise na sua biblioteca...'}
                        placeholderTextColor="#999"
                        returnKeyType="search"
                    />
                    <SearchIconButton onPress={handleSubmit}>
                        <SearchIcon source={require('../assets/images/search.png')} />
                    </SearchIconButton>
                </SearchBar>

                <MenuButton onPress={() => setMenuVisible(true)}>
                    <Ionicons name="menu" size={28} color="#002F87" />
                </MenuButton>
            </Container>

            <MenuHamburger visible={menuVisible} onClose={() => setMenuVisible(false)} />
        </>
    );
}

const Container = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 10px 15px;
    margin-top: 31px;
    background-color: #fff;
    border-bottom-width: 1px;
    border-bottom-color: #e0e0e0;
`;

const LogoButton = styled.TouchableOpacity`
    padding: 5px;
    background-color: transparent;
`;

const LeftLogo = styled.Image`
    width: 32px;
    height: 32px;
`;

const SearchBar = styled.View`
    flex: 0.7;
    flex-direction: row;
    align-items: center;
    border-width: 1px;
    border-color: #002f87;
    border-radius: 10px;
    padding-left: 10px;
    position: relative;
`;

const SearchInput = styled(TextInput)`
    flex: 1;
    height: 40px;
    color: #333;
`;

const SearchIconButton = styled.TouchableOpacity`
    position: absolute;
    top: -10px;
    right: -10px;
`;

const SearchIcon = styled.Image`
    width: 32px;
    height: 32px;
`;

const MenuButton = styled.TouchableOpacity`
    flex: 0.15;
    align-items: center;
`;
