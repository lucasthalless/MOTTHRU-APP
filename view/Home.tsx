import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { homeStyles } from "./styles/main";
import { useTheme } from "../context/themeContext";

const HomeView: React.FC<any> = () => {

    const { theme, setTheme, colors } = useTheme();

    return (
        <View style={{...homeStyles.container, backgroundColor: colors.background }}>
            <View style={homeStyles.header}>
                <View style={homeStyles.userInfo}>
                <Image
                    source={require('../assets/profile.png')}
                    style={homeStyles.avatar}
                />
                <Text style={homeStyles.welcome}>
                    BEM-VINDO(A)!
                </Text>
                </View>
                <TouchableOpacity onPress={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                    <Text style={homeStyles.bell}>{theme === 'dark' ? '☀️' : '🌙'}</Text>
                </TouchableOpacity>
            </View>

            <View style={homeStyles.content}>
                <Text style={homeStyles.title}>O que vamos fazer hoje?</Text>

                <View style={homeStyles.buttonGrid}>
                    <TouchableOpacity style={homeStyles.actionButton}>
                        <Text style={homeStyles.buttonText}>Cadastrar nova moto</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={homeStyles.actionButton}>
                        <Text style={homeStyles.buttonText}>Atualizar status</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={homeStyles.actionButton}>
                        <Text style={homeStyles.buttonText}>Consultar status</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={homeStyles.actionButton}>
                        <Text style={homeStyles.buttonText}>Deletar registros</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    );
};

export { HomeView };
