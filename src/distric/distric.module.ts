import { Module } from '@nestjs/common';
import { DistricService } from './distric.service';
import { DistricController } from './distric.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Distric } from './models/distric.model';
import { Region } from 'src/region/models/region.models';

@Module({
  imports:[SequelizeModule.forFeature([Distric, Region])],
  controllers: [DistricController],
  providers: [DistricService],
})
export class DistricModule {}
