import { useContext, useEffect, useState } from 'react';
import { LoginCallback } from '../fetcher/usuarioFetcher';
import { Usuario, UsuarioErro } from '../model/usuario';
import { MainStackNavigationProp } from '../navigation/navigationDefinition';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../context/mainContext';
import { authService } from '../service/authService';

const usuarioLimpo: Usuario = {
    email: "", senha: ""
};

const useUsuarioControl = () => {
    const [usuario, setUsuario] = useState<Usuario>(usuarioLimpo);
    const [usuarioErro, setUsuarioErro] = useState<UsuarioErro>({});

    const { email, setEmail } = useContext(MainContext);

    const [loading, setLoading] = useState<boolean>(false);
    const [exibirSenha, setExibirSenha] = useState<boolean>(false);
    const [mensagem, setMensagem] = useState<string>("");
    const [status, setStatus] = useState<string>("sucesso");

    const navigation = useNavigation<MainStackNavigationProp>();

    const callback: LoginCallback = (
        success: boolean,
        texto: string,
    ) => {
        if (success) {
            setMensagem("Usuario autenticado com sucesso");
            setStatus("sucesso");
            setEmail(usuario.email);
            navigation.navigate("Home", { screen: "Home" });
        } else {
            setMensagem(texto);
            setStatus("erro");
            setEmail(null);
            // if (erros) {
            //     setUsuarioErro(erros);
            // }
        }
        setLoading(false);
    }

    const login = async () => {
        setUsuarioErro({});
        setLoading(true);
        setMensagem("");
        setStatus("");
        try {
            const { user, error } = await authService.signIn(usuario.email, (usuario as any).senha);
            if (error) {
                setMensagem(error);
                setStatus('erro');
                callback(false, error);
                if (error.toLowerCase().includes('senha')) setUsuarioErro((p) => ({ ...p, senha: error }));
                if (error.toLowerCase().includes('email')) setUsuarioErro((p) => ({ ...p, email: error }));
                return;
            }
            setUsuario(user as Usuario)
            setStatus('ok');
            setMensagem('Login bem sucedido');
            callback(true, "");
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

    const register = async () => {
        setUsuarioErro({});
        setLoading(true);
        setMensagem("");
        setStatus("");
        try {
            const { user, error } = await authService.signUp(usuario.email, (usuario as any).senha);
            if (error) {
                setMensagem(error);
                setStatus('erro');
                callback(false, error);
                if (error.toLowerCase().includes('senha')) setUsuarioErro((p) => ({ ...p, senha: error }));
                if (error.toLowerCase().includes('email')) setUsuarioErro((p) => ({ ...p, email: error }));
                return;
            }
            setUsuario(user as Usuario)
            setStatus('ok');
            setMensagem('Login bem sucedido');
            callback(true, "");
            navigation.navigate("Home", { screen: "Home" });
        } finally {
            setLoading(false);
        }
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

    // useEffect(() => {
    //     const unsub = authService.onAuthState((u) => {
    //     if (u) {
    //         setUsuario(u);
    //     } else {
    //         setUsuario({ email: '', senha: '' });
    //     }
    //     });
    //     return unsub;
    // }, []);

    return {
        usuario, usuarioErro,
        loading, mensagem, status,
        exibirSenha, setExibirSenha,
        handlerInput, login, logout, register,
        navigateRegistro, navigateLogin
    }
}

export { useUsuarioControl };
