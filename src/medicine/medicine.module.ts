import { Module } from '@nestjs/common';
import { MedicineService } from './medicine.service';
import { MedicineController } from './medicine.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Medicine } from './models/medicine.model';
import { MedicineType } from 'src/medicine-type/models/medicine-type.model';
import { Pharmaci } from 'src/pharmacis/models/pharmaci.model';
import { Stock } from 'src/stock/models/stock.model';

@Module({
  imports:[SequelizeModule.forFeature([Medicine, MedicineType, Pharmaci, Stock])],
  controllers: [MedicineController],
  providers: [MedicineService],
})
export class MedicineModule {}
