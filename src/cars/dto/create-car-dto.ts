import { IsString } from "class-validator"

export class CreateCarDto{

    @IsString({message: 'La brand es obligatoria y debe ser un string'})
    readonly brand:string;

    @IsString()
    readonly model:string;

}