import { Module } from '@nestjs/common';
import { PharmacisService } from './pharmacis.service';
import { PharmacisController } from './pharmacis.controller';
import { Pharmaci } from './models/pharmaci.model';
import { Stock } from 'src/stock/models/stock.model';
import { Region } from 'src/region/models/region.models';
import { Medicine } from 'src/medicine/models/medicine.model';
import { Distric } from 'src/distric/models/distric.model';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forFeature([Pharmaci, Stock, Region, Medicine, Distric]),
  ],
  controllers: [PharmacisController],
  providers: [PharmacisService],
})
export class PharmacisModule {}
