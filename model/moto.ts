import { InferType, object, string, number } from 'yup';

const motoSchema = object({
  id: number().required(),
  placa: string().required().max(7, "Placa não pode ter mais que 7 caracteres"),
  chassi: string().required().max(17, "Chassi não pode ter mais que 17 caracteres"),
  numMotor: string().optional().max(20, "Número do motor não pode ter mais que 20 caracteres"),
  patioId: number().required()
});

type Moto = InferType<typeof motoSchema>;

interface MotoErro {
  placa?: string;
  chassi?: string;
  numMotor?: string;
  patioId?: string;
}

export { motoSchema, Moto, MotoErro };
