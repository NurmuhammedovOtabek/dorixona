import { Injectable } from '@nestjs/common';
import { CreatePharmaciDto } from './dto/create-pharmaci.dto';
import { UpdatePharmaciDto } from './dto/update-pharmaci.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Pharmaci } from './models/pharmaci.model';

@Injectable()
export class PharmacisService {
  constructor(
    @InjectModel(Pharmaci) private readonly pharmaciModel: typeof Pharmaci
  ){}

  async create(createPharmaciDto: CreatePharmaciDto) {
     const stoc = await this.pharmaciModel.create(createPharmaciDto);
     return stoc;
  }

  async findAll() {
    const pharmaci = await this.pharmaciModel.findAll({ include: { all: true } });
    if (pharmaci.length === 0) {
      return "Malumot mavjud emas";
    }
    return pharmaci;
  }

  async findOne(id: number) {
    const pharmaci = await this.pharmaciModel.findByPk(id);
    if (!pharmaci) {
      return "Bunday pharmaci mavjud emas";
    }
    return pharmaci;
  }

  async update(id: number, updatePharmaciDto: UpdatePharmaciDto) {
    const pharmaci = await this.pharmaciModel.findByPk(id);
    if (!pharmaci) {
      return "Bunday pharmaci mavjud emas";
    }
    const updatePharmaci = await this.pharmaciModel.update(updatePharmaciDto, {
      where: { id },
      returning: true,
    });
    return updatePharmaci[1][0];
  }

  async remove(id: number) {
    const pharmaci = await this.pharmaciModel.findByPk(id);
    if (!pharmaci) {
      return "Bunday pharmaci mavjud emas";
    }
    await this.pharmaciModel.destroy({ where: { id } });
    return "Malumot ochrildi ";
  }
}
