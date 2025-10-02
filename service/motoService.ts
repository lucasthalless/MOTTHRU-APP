import { ValidationError } from 'yup';
import { apagarApi, atualizarApi, CallBackApagar, CallBackAtualizar, CallBackCarregar, CallBackSalvar, carregarApi, salvarApi } from '../fetcher/motoFetcher';
import { Moto, MotoErro, motoSchema } from '../model/moto';

const salvarMoto = (moto: Moto, callback: CallBackSalvar) => {
    console.log("servico:salvarMoto() - acionado");
    motoSchema.validate(moto, { abortEarly: false })
        .then(() => {
            salvarApi(moto, callback);
        })
        .catch((error) => {
            const errosFinais: MotoErro = {}
            error.inner.forEach((er: ValidationError) => {
                errosFinais[er.path as keyof typeof errosFinais] =
                    er.message
            });
            console.log("Erros Finais ==> ", errosFinais);

            callback(false, error.message, errosFinais)
        })
}


const atualizarMoto = (
    id: string, moto: Moto,
    callback: CallBackAtualizar
) => {
    console.log("servico:atualizarMoto() - acionado");
    motoSchema.validate(moto, { abortEarly: false })
        .then(() => {
            atualizarApi(id, moto, callback)
        })
        .catch((error) => {
            const errosFinais: MotoErro = {}
            error.inner.forEach((er: ValidationError) => {
                errosFinais[er.path as keyof typeof errosFinais] =
                    er.message
            });
            console.log("Erros Finais ==> ", errosFinais);

            callback(false, error.message, errosFinais)
        })
}

const apagarMoto = (id: string, callback: CallBackApagar) => {
    console.log("servico:apagarMoto() - acionado");
    apagarApi(id, callback);
}

const carregarMotos = (carregarCallBack: CallBackCarregar) => {
    carregarApi(carregarCallBack);
}

export {
    salvarMoto, carregarMotos,
    apagarMoto, atualizarMoto
};