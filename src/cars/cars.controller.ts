import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UsePipes} from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto, UpdateCarDto } from './dto';


@Controller('cars')
export class CarsController {

    constructor(
        private readonly carsService: CarsService,
    ){}

    @Get()
    getAllCars()
    {
        return this.carsService.findAll();
    }

    @Get(':id')
    getCarById(@Param('id', new ParseUUIDPipe()) id:string)
    {
        return this.carsService.findOneById(id);
    }

    @Post()
    @UsePipes()
    createCard(@Body() createCarDTO:CreateCarDto)
    {
        return this.carsService.create(createCarDTO);
    }

    @Patch(':id')
    updateCard(
        @Param('id', new ParseUUIDPipe()) id:string,
        @Body() updateCarDTO:UpdateCarDto)
    {
        return this.carsService.update(id, updateCarDTO);
    }

    @Delete(':id')
    deleteCard(@Param('id', new ParseUUIDPipe()) id:string){
        return this.carsService.delete(id);
    }

}
