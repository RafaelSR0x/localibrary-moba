import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/home';
import DetalhesLivro from '../screens/detalhes-livro';
import Bibliotecas from '../screens/bibliotecas';
import ResultadoBusca from '../screens/resultado-busca';
import DetalhesBiblioteca from '../screens/detalhes-biblioteca';
import Mapa from '../screens/mapa';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const screenOptions = {
        headerShown: false,
        gestureEnabled: true,
        animation: 'default',
    };

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={screenOptions}>
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Mapa" component={Mapa} />
                <Stack.Screen name="DetalhesBiblioteca" component={DetalhesBiblioteca} />
                <Stack.Screen name="DetalhesLivro" component={DetalhesLivro} />
                <Stack.Screen name="Bibliotecas" component={Bibliotecas} />
                <Stack.Screen name="ResultadoBusca" component={ResultadoBusca} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
