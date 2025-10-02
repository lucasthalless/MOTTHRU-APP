import { useEffect, useState, useContext } from 'react';
import { Moto, MotoErro } from '../model/moto';
import { apagarMoto, atualizarMoto, carregarMotos, salvarMoto } from '../service/motoService';
import { CallBackApagar, CallBackAtualizar, CallBackCarregar, CallBackSalvar } from '../fetcher/motoFetcher';
import { MotoStackNavigatorProp } from '../navigation/navigationDefinition';
import { useNavigation } from '@react-navigation/native';

const motoLimpa: Moto = {
    id: 0, placa: "", chassi: "", numMotor: "", patioId: 0
};

const useMotoControl = () => {

    const [moto, setMoto] = useState<Moto>(motoLimpa);
    const [motoLista, setMotoLista] = useState<Moto[]>([]);
    const [motoErro, setMotoErro] = useState<any>({});

    const [loading, setLoading] = useState<boolean>(false);
    const [mensagem, setMensagem] = useState<string>("");
    const [status, setStatus] = useState<string>("sucesso");

    const navigation = useNavigation<MotoStackNavigatorProp>();
    

    useEffect(() => { carregar(); }, []);

    const callback: CallBackSalvar =
        (sucesso: boolean, texto: string, erros?: MotoErro) => {
            if (sucesso) {
                setMensagem("Moto gravada com sucesso");
                setStatus("sucesso");
                setMoto(motoLimpa);
                carregar();
            } else {
                setMensagem(texto);
                setStatus("erro")
                if (erros) {
                    setMotoErro(erros);
                }
            }
            setLoading(false);
        }

    const callbackAtualizar: CallBackAtualizar =
        (sucesso: boolean, texto: string, erros?: MotoErro) => {
            if (sucesso) {
                setMensagem("Moto atualizada com sucesso");
                setStatus("sucesso");
                setMoto(motoLimpa);
                carregar();
                navigation.navigate("MotoListagem");
            } else {
                setMensagem(texto);
                setStatus("erro")
                if (erros) {
                    setMotoErro(erros);
                }
            }
            setLoading(false);
        }

    const salvar = () => {
        setLoading(true);
        setMotoErro({});
        if (moto.id) {
            atualizarMoto(moto.id, moto, callbackAtualizar);
        } else {
            salvarMoto(moto, callback);
        }
    }

    const callbackApagar: CallBackApagar =
        (sucesso: boolean, texto: string) => {
            if (sucesso) {
                setMensagem("Moto apagada com sucesso");
                setStatus("sucesso");
                carregar();
            } else {
                setMensagem(texto);
                setStatus("erro")
            }
            setLoading(false);
        }

    const apagar = (id: number) => {
        setLoading(true);
        setMotoErro({});
        apagarMoto(id, callbackApagar);
    }

    const atualizar = (id: number) => {
        const motosSelecionadas = motoLista
            .filter((c: Moto) => c.id == id)
        if (motosSelecionadas.length > 0) {
            setMoto(motosSelecionadas[0]);
            navigation.navigate("MotoForm");
        }
    }

    const callbackCarregar: CallBackCarregar =
        (sucesso: boolean, texto: string, lista: Moto[]) => {
            if (sucesso) {
                setStatus("sucesso")
                setMensagem(`Foram carregadas ${lista.length} motos`);
                setMotoLista(lista);
            } else {
                setStatus("erro")
                setMensagem(texto);
            }
            setLoading(false);
        }

    const carregar = () => {
        setLoading(true);
        setMotoErro({});
        carregarMotos(callbackCarregar);
    }

    // const handlerInput = (texto: string | number, nomeCampo: keyof typeof motoLimpa) => {
    //     const novaMoto = { ...moto };
    //     novaMoto[nomeCampo] = texto;
    //     setMoto(novaMoto);
    // }

    const navigateToMotoListagem = () => {
        navigation.navigate("MotoListagem");
    }

    const navigateToMotoForm = () => {
        navigation.navigate("MotoForm");
    }

    return {
        moto, motoLista,
        // handlerInput,
        salvar, carregar, apagar, atualizar,
        loading, mensagem, motoErro, status,
        navigateToMotoListagem, navigateToMotoForm
    }
}

export { useMotoControl };