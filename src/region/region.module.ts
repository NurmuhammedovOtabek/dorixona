import { Module } from '@nestjs/common';
import { RegionService } from './region.service';
import { RegionController } from './region.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Region } from './models/region.models';
import { Distric } from 'src/distric/models/distric.model';

@Module({
  imports:[SequelizeModule.forFeature([Region, Distric])],
  controllers: [RegionController],
  providers: [RegionService],
})
export class RegionModule {}
