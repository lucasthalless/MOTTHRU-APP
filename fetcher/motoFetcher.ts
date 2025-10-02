import { Moto } from '../model/moto';
import axios, { AxiosResponse } from 'axios';
import { apiBaseUrl } from './global';

const apiMoto = axios.create({
    baseURL: `${apiBaseUrl}`
});

interface CallBackSalvar {
    (sucesso: boolean, mesagem: string, erros?: object): void
}

interface CallBackCarregar {
    (sucesso: boolean, mesagem: string, lista: Moto[]): void
}

interface CallBackApagar {
    (sucesso: boolean, mesagem: string): void
}

interface CallBackAtualizar {
    (sucesso: boolean, mesagem: string, erros?: object): void
}

const salvarApi = (moto: Moto, callback: CallBackSalvar) => {
    console.log("salvarApi(): acionado");
    apiMoto.post("/moto", moto)
        .then(() => {
            callback(true, "");
        })
        .catch((erro: string) => {
            callback(false, erro)
        });
}

const apagarApi = (id: number, callback: CallBackApagar) => {
    console.log("salvarApi(): acionado");
    apiMoto.delete(`/moto/${id}`)
        .then(() => {
            callback(true, "");
        })
        .catch((erro: string) => {
            callback(false, erro)
        });
}

const atualizarApi = (
    id: number, moto: Moto,
    callback: CallBackAtualizar
) => {
    console.log("atualizarApi(): acionado");
    apiMoto.put(`/moto/${id}`, moto)
        .then(() => {
            callback(true, "");
        })
        .catch((erro: string) => {
            callback(false, erro)
        });
}

const carregarApi = (callback: CallBackCarregar) => {
    console.log("carregarApi(): acionado");
    apiMoto.get("/moto.json")
        .then((response: AxiosResponse<any, any>) => {
            const lista: Moto[] = [];
            for (const chave in response.data) {
                const obj: Moto = response.data[chave as keyof Moto];
                lista.push(obj);
            }
            callback(true, "", lista);
        })
        .catch((erro: string) => {
            callback(false, erro, [])
        });
}


export {
    salvarApi, carregarApi, apagarApi, atualizarApi,
    CallBackSalvar, CallBackCarregar, CallBackApagar, CallBackAtualizar
};