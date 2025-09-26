import { Module } from '@nestjs/common';
import { StockService } from './stock.service';
import { StockController } from './stock.controller';
import { Stock } from './models/stock.model';
import { Medicine } from 'src/medicine/models/medicine.model';
import { Pharmaci } from 'src/pharmacis/models/pharmaci.model';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports :[SequelizeModule.forFeature([Stock, Medicine, Pharmaci])],
  controllers: [StockController],
  providers: [StockService],
})
export class StockModule {}
