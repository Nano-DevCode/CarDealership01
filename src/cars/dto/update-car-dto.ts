import { IsOptional, IsString, IsUUID } from "class-validator"

export class UpdateCarDto{

    @IsString()
    @IsUUID()
    @IsOptional()
    readonly id?:string;

    @IsOptional()
    @IsString({message: 'La brand es obligatoria y debe ser un string'})
    readonly brand?:string;

    @IsOptional()
    @IsString()
    readonly model?:string;

}