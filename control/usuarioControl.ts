import { useContext, useState } from 'react';
import { usuarioLogin, usuarioRegistro } from '../service/usuarioService';
import { LoginCallback } from '../fetcher/usuarioFetcher';
import { Usuario, UsuarioErro } from '../model/usuario';
import { MainStackNavigationProp } from '../navegacao/navigationDefinition';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../contexto/mainContext';
import { authService } from '../service/authService';

const usuarioLimpo: Usuario = {
    email: "", senha: ""
};

const useUsuarioControl = () => {
    const [usuario, setUsuario] = useState<Usuario>(usuarioLimpo);
    const [usuarioErro, setUsuarioErro] = useState<UsuarioErro>({});

    const { email, setEmail,
        token, setToken } = useContext(MainContext);

    const [loading, setLoading] = useState<boolean>(false);
    const [mensagem, setMensagem] = useState<string>("");
    const [status, setStatus] = useState<string>("sucesso");

    const navigation = useNavigation<MainStackNavigationProp>();

    const callback: LoginCallback =
        (success: boolean, texto: string, tokenRecebido?: string) => {
            if (success) {
                setMensagem("Usuario autenticado com sucesso");
                setStatus("sucesso");
                setToken(tokenRecebido ?? null);
                setEmail(usuario.email);
                navigation.navigate("Home", { screen: "Home" });
            } else {
                setMensagem(texto);
                setStatus("erro");
                setToken(null);
                setEmail(null);
                // if (erros) {
                //     setUsuarioErro(erros);
                // }
            }
            setLoading(false);
        }

    const login = async () => {
        setUsuarioErro({});
        usuarioLogin(usuario, callback);
        setLoading(true);
        setMensagem("");
        setStatus("");
        setUsuarioErro({});
        try {
        const { user, error } = await authService.signIn(usuario.email, (usuario as any).senha);
        if (error) {
            setMensagem(error);
            setStatus('erro');
            if (error.toLowerCase().includes('senha')) setUsuarioErro((p) => ({ ...p, senha: error }));
            if (error.toLowerCase().includes('email')) setUsuarioErro((p) => ({ ...p, email: error }));
            return;
        }
        setStatus('ok');
        setMensagem('Login bem sucedido');
        navigation.navigate("Home", { screen: "Home" });
        } finally {
        setLoading(false);
        }
    }

    const logout = async () => {
        setLoading(true);
        try {
            await authService.signOut();
            navigation.replace('Entrar');
        } finally {
            setLoading(false);
        }
    }

    const register = () => {
        setLoading(true);
        setUsuarioErro({});
        usuarioRegistro(usuario, callback);
    }

    const navigateRegistro = () => {
        navigation.navigate("Registrar");
    }

    const navigateLogin = () => {
        navigation.navigate("Entrar");
    }

    const handlerInput = (texto: string, nomeCampo: string) => {
        const novoUsuario = { ...usuario };
        novoUsuario[nomeCampo as keyof typeof novoUsuario] = texto;
        setUsuario(novoUsuario);
    }

    return {
        usuario, usuarioErro,
        loading, mensagem, status,
        handlerInput, login, logout, register,
        navigateRegistro, navigateLogin
    }
}

export { useUsuarioControl };
