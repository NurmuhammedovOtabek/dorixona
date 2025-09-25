import { Injectable } from '@nestjs/common';
import { CreateMedicineTypeDto } from './dto/create-medicine-type.dto';
import { UpdateMedicineTypeDto } from './dto/update-medicine-type.dto';
import { InjectModel } from '@nestjs/sequelize';
import { MedicineType } from './models/medicine-type.model';

@Injectable()
export class MedicineTypeService {
  constructor(
    @InjectModel(MedicineType)
    private readonly medicineTypeModel: typeof MedicineType
  ) {}

  async create(createMedicineTypeDto: CreateMedicineTypeDto) {
    const medicine = await this.medicineTypeModel.create(createMedicineTypeDto);
    return {
      message: "success",
      data: medicine,
    };
  }

  async findAll(): Promise<MedicineType[] | string> {
    const medicine = await this.medicineTypeModel.findAll({include:{all:true}});
    if (medicine.length === 0) {
      return "malumot hali mavjud emas";
    }
    return medicine;
  }

  async findOne(id: number): Promise<MedicineType | string> {
    const medicine = await this.medicineTypeModel.findByPk(id);
    if (!medicine) {
      return "Bunday medicine mavjud emas";
    }
    return medicine;
  }

  async update(id: number, updateMedicineTypeDto: UpdateMedicineTypeDto): Promise<MedicineType | string> {
    const filtr = await this.medicineTypeModel.findByPk(id);
    if (!filtr) {
      return "Bunday aydili region yoq";
    }
    const updateMedicine = await this.medicineTypeModel.update(updateMedicineTypeDto, {
      where: { id },
      returning: true,
    });
    return updateMedicine[1][0];
  }

  async remove(id: number) {
     const filtr = await this.medicineTypeModel.findByPk(id);
     if (!filtr) {
       return "Bunday aydili region yoq";
     }
     const delMedicineType = await this.medicineTypeModel.destroy({ where: { id } });
     return { message: "MedicineType ochirildai", id };
  }
}
