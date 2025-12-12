import React from 'react';
import styled from 'styled-components/native';
import { ScrollView } from 'react-native';

export default function BookDetailsTabs({ activeTab, onTabChange }) {
    const tabs = [
        { id: 'geral', label: 'Geral' },
        { id: 'autor', label: 'Autor' },
        { id: 'sinopse', label: 'Sinopse' },
        { id: 'informacoes', label: 'Informações Técnicas' },
    ];

    return (
        <TabsWrapper>
            <TabsScrollContainer
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    paddingHorizontal: 10,
                    paddingVertical: 0,
                    gap: 8,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexGrow: 1,
                }}
            >
                {tabs.map((tab) => (
                    <TabButton key={tab.id} active={activeTab === tab.id} onPress={() => onTabChange(tab.id)}>
                        <TabText active={activeTab === tab.id}>{tab.label}</TabText>
                    </TabButton>
                ))}
            </TabsScrollContainer>
        </TabsWrapper>
    );
}

const TabsWrapper = styled.View`
    height: 42px;
    background-color: #fff;
    align-items: center;
    justify-content: center;
`;

const TabsScrollContainer = styled(ScrollView)`
    background-color: #fff;
    height: 34px;
`;

const TabButton = styled.TouchableOpacity`
    background-color: ${(props) => (props.active ? '#FFD700' : '#F5F5F5')};
    padding: 4px 12px;
    border-radius: 13px;
    min-width: 68px;
    align-items: center;
    height: 30px;
`;

const TabText = styled.Text.attrs({ allowFontScaling: false })`
    color: ${(props) => (props.active ? '#000' : '#666')};
    font-size: 14px;
    font-weight: ${(props) => (props.active ? 'bold' : 'normal')};
`;
