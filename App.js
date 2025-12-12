import { StatusBar } from 'expo-status-bar';
import styled from 'styled-components/native';
import { useFonts } from 'expo-font';
import React, { useEffect } from 'react';
import AppNavigator from './src/navigation/navigation';

const ContainerApp = styled.View`
    flex: 1;
`;

export default function App() {
    const [fontsLoaded] = useFonts({
        'Playfair-Display-Regular': require('./src/assets/fonts/playfair-display/PlayfairDisplay-Regular.ttf'),
        'Volkhov-Regular': require('./src/assets/fonts/Volkhov/Volkhov-Regular.ttf'),
        'Volkhov-Bold': require('./src/assets/fonts/Volkhov/Volkhov-Bold.ttf'),
        'Playfair-Display-Bold': require('./src/assets/fonts/playfair-display/PlayfairDisplay-Bold.ttf'),
    });

    useEffect(() => {
        if (fontsLoaded) {
            console.log('[App] Fontes carregadas, iniciando navegação');
        } else {
            console.log('[App] Carregando fontes...');
        }
    }, [fontsLoaded]);

    if (!fontsLoaded) {
        return null;
    }

    return (
        <ContainerApp>
            <AppNavigator />
        </ContainerApp>
    );
}
