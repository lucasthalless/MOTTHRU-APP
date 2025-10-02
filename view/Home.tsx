import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { homeStyles } from "./styles/main";

const HomeView: React.FC<any> = () => {

    return (
        <View style={homeStyles.container}>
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
                <TouchableOpacity>
                <Text style={homeStyles.bell}>🔔</Text>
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
