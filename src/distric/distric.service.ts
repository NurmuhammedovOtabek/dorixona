import { Injectable } from '@nestjs/common';
import { CreateDistricDto } from './dto/create-distric.dto';
import { UpdateDistricDto } from './dto/update-distric.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Distric } from './models/distric.model';

@Injectable()
export class DistricService {

  constructor(
      @InjectModel(Distric) private readonly districModel: typeof Distric
    ) {}

  async create(createDistricDto: CreateDistricDto) {
    const distric = await this.districModel.create(createDistricDto);
    return {
      message: "success",
      data: distric,
    };
  }

  async findAll() {
    const distric = await this.districModel.findAll({ include: { all: true } });
    if (distric.length === 0) {
      return "malumot hali mavjud emas";
    }
    return distric;
  }

  async findOne(id: number) {
    const distric = await this.districModel.findByPk(id);
    if (!distric) {
      return "Bunday distric mavjud emas";
    }
    return distric;
  }

  async update(id: number, updateDistricDto: UpdateDistricDto) {
   const filtr = await this.districModel.findByPk(id);
   if (!filtr) {
     return "Bunday aydili region yoq";
   }
   const updateReion = await this.districModel.update(updateDistricDto, {
     where: { id },
     returning: true,
   });
   return updateReion[1][0];
  }

  async remove(id: number) {
    const filtr = await this.districModel.findByPk(id);
    if (!filtr) {
      return "Bunday aydili region yoq";
    }
    const delRegion = await this.districModel.destroy({where: {id}})
    return {message: "Region ochirildai", id}
  
  }
}
