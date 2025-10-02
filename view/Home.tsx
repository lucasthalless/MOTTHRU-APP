import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { homeStyles } from "./styles/main";
import { useTheme } from "../context/themeContext";
import { useMotoControl } from "../control/motoControl";
import { usePatioControl } from "../control/patioControl";

const HomeView: React.FC<any> = () => {

    const { theme, setTheme, colors } = useTheme();
    const { navigateToMotoListagem } = useMotoControl();
    const { navigateToPatio } = usePatioControl();

    return (
        <View style={{ ...homeStyles.container, backgroundColor: theme === 'dark' ? '#000' : '#ebebeb' }}>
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
                <Text style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    marginBottom: 20,
                    color: theme === 'dark' ? '#ebebeb' : '#000'
                }}>O que vamos fazer hoje?</Text>

                <View style={homeStyles.buttonGrid}>
                    <TouchableOpacity style={homeStyles.actionButton} onPress={navigateToMotoListagem}>
                        <Text style={homeStyles.buttonText}>Consultar motos</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={homeStyles.actionButton} onPress={navigateToPatio}>
                        <Text style={homeStyles.buttonText}>Consultar pátio</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    );
};

export { HomeView };
