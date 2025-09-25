import { Injectable } from '@nestjs/common';
import { CreateRegionDto } from './dto/create-region.dto';
import { UpdateRegionDto } from './dto/update-region.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Region } from './models/region.models';

@Injectable()
export class RegionService {
  constructor(
    @InjectModel(Region) private readonly regionModel: typeof Region
  ) {}

  async create(createRegionDto: CreateRegionDto) {
    const region = await this.regionModel.create(createRegionDto);
    return {
      message: "success",
      data: region,
    };
  }

  async findAll(): Promise<Region[] | string> {
    const region = await this.regionModel.findAll({include:{all:true}});
    if (region.length === 0) {
      return "malumot hali mavjud emas";
    }
    return region;
  }

  async findOne(id: number): Promise<Region | string> {
    const region = await this.regionModel.findByPk(id);
    if (!region) {
      return "Bunday region mavjud emas";
    }
    return region;
  }

  async update(
    id: number,
    updateRegionDto: UpdateRegionDto
  ): Promise<Region | string> {
    const filtr = await this.regionModel.findByPk(id)
    if(!filtr){
      return "Bunday aydili region yoq"
    }
    const updateReion = await this.regionModel.update(updateRegionDto,{
      where:{id},
      returning:true
    })
    return updateReion[1][0]
  }

  async remove(id: number) {
    const filtr = await this.regionModel.findByPk(id);
    if (!filtr) {
      return "Bunday aydili region yoq";
    }
    const delRegion = await this.regionModel.destroy({where: {id}})
    return {message: "Region ochirildai", id}
  }
}
