import { Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuid} from 'uuid';
import { CreateCarDto, UpdateCarDto } from './dto';

@Injectable()
export class CarsService {

    private cars:Car[] = [
        /* {
            id:uuid(),
            brand: 'Toyota',
            model: 'Corolla'
        },
        {
            id:uuid(),
            brand: 'Honda',
            model: 'Civic'
        },
        {
            id:uuid(),
            brand: 'Jeep',
            model: 'Wrangler'
        }, */
    ]

    findAll() {
        return this.cars;
    }

    findOneById(id:string){
        const car = this.cars.find(car => car.id === id);
        if(!car) {
            throw new NotFoundException(`El carro con id ${id} no existe`);
        };
        return car;
    }  

    create(createCarDto:CreateCarDto){
        
        const newCar:Car = {
            id: uuid(),
            brand: createCarDto.brand,
            model: createCarDto.model,
        }
        this.cars.push(newCar);
        return newCar;
    }

    update(id: string, updateCarDto: UpdateCarDto): Car {

        let carDB = this.findOneById(id); 

        if(updateCarDto.id && updateCarDto.id !== id){
            throw new NotFoundException(`El carro con id ${id} no existe`);
        }

        this.cars = this.cars.map(car => {

            if (car.id === id) {
                const updatedCar = {
                    ...car,            
                    ...updateCarDto,  
                    id               
                };
                carDB = updatedCar;   
                return updatedCar;
            }

            return car; 
        });

        return carDB;
    }

    delete(id:string){
        const car =this.findOneById(id);
        this.cars = this.cars.filter(car => car.id !== id);
        return car;
    }

    fillCarsWithSeedData(cars: Car[]){
        this.cars = cars;
    }
}
