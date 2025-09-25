import { Injectable } from '@nestjs/common';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Medicine } from './models/medicine.model';

@Injectable()
export class MedicineService {
   constructor(
      @InjectModel(Medicine)
      private readonly medicineModel: typeof Medicine
    ) {}

  async create(createMedicineDto: CreateMedicineDto) {
    const medicine = await this.medicineModel.create(createMedicineDto);
    return {
      message: "success",
      data: medicine,
    };
  }

  async findAll():Promise<Medicine[] | string > {
    const medicine = await this.medicineModel.findAll({
      include: { all: true },
    });
    if (medicine.length === 0) {
      return "malumot hali mavjud emas";
    }
    return medicine;
  }

  async findOne(id: number) {
    const medicine = await this.medicineModel.findByPk(id);
    if (!medicine) {
      return "Bunday medicine mavjud emas";
    }
    return medicine;
  }

  async update(id: number, updateMedicineDto: UpdateMedicineDto) {
    const filtr = await this.medicineModel.findByPk(id);
    if (!filtr) {
      return "Bunday aydili region yoq";
    }
    const updateMedicine = await this.medicineModel.update(
      updateMedicineDto,
      {
        where: { id },
        returning: true,
      }
    );
    return updateMedicine[1][0];
  }

  async remove(id: number) {
    const filtr = await this.medicineModel.findByPk(id);
    if (!filtr) {
      return "Bunday aydili region yoq";
    }
    const delMedicine = await this.medicineModel.destroy({
      where: { id },
    });
    return { message: "Medicine ochirildai", id };
  }
}
