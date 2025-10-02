import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { appMenuStyle } from "./styles/main";
import { useUsuarioControl } from "../control/usuarioControl";

const AppMenu: React.FC<any> = () => {

    const { logout } = useUsuarioControl()

    return (
        <View style={appMenuStyle.container}>
            <View style={appMenuStyle.buttonGrid}>
                <TouchableOpacity onPress={logout}>
                    <Text style={appMenuStyle.buttonText}>Sair</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export { AppMenu };
