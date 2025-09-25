import { Module } from '@nestjs/common';
import { RegionModule } from './region/region.module';
import { DistricModule } from './distric/distric.module';
import { MedicineTypeModule } from './medicine-type/medicine-type.module';
import { MedicineModule } from './medicine/medicine.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { Region } from './region/models/region.models';
import { MedicineType } from './medicine-type/models/medicine-type.model';
import { Medicine } from './medicine/models/medicine.model';
import { Distric } from './distric/models/distric.model';

@Module({
  imports: [ 
    ConfigModule.forRoot({envFilePath: ".env", isGlobal: true}),
    SequelizeModule.forRoot({
      dialect:"postgres",
      host: process.env.PG_HOST,
      port:Number(process.env.PG_PORT),
      username: process.env.PG_USER,
      password: process.env.PG_PASSWORD,
      database: process.env.PG_DATABASE,
      models:[Region, MedicineType, Medicine, Distric],
      autoLoadModels:true,
      logging: false,
      sync: {alter: true}
    }),
    RegionModule, DistricModule, MedicineTypeModule, MedicineModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
