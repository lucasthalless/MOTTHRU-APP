import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useUsuarioControl } from "../control/usuarioControl";
import { homeStyles } from "./styles/main";

const HomeView: React.FC<any> = () => {

  const {
    loading, usuario,
    handlerInput, login,
    navigateRegistro,
    mensagem, status
  } = useUsuarioControl();

    return (
        <View style={homeStyles.container}>
            <View style={homeStyles.header}>
                <Text style={homeStyles.welcome}>BEM-VINDO(A),</Text>
                <Text style={homeStyles.userName}>${usuario.email.substring(usuario.email.indexOf("@"))}!</Text>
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
