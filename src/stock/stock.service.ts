import { Injectable } from '@nestjs/common';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Stock } from './models/stock.model';

@Injectable()
export class StockService {
  constructor(@InjectModel(Stock) private readonly stockModel: typeof Stock) {}

  async create(createStockDto: CreateStockDto) {
    const stoc = await this.stockModel.create(createStockDto);
    return stoc;
  }

  async findAll(): Promise<Stock[] | string> {
    const stoc = await this.stockModel.findAll({ include: { all: true } });
    if (stoc.length === 0) {
      return "Malumot mavjud emas";
    }
    return stoc;
  }

  async findOne(id: number): Promise<Stock | string> {
    const stock = await this.stockModel.findByPk(id);
    if (!stock) {
      return "Bunday stock mavjud emas";
    }
    return stock;
  }

  async update(
    id: number,
    updateStockDto: UpdateStockDto
  ): Promise<Stock | string> {
    const stock = await this.stockModel.findByPk(id);
    if (!stock) {
      return "Bunday stock mavjud emas";
    }
    const updateStpck = await this.stockModel.update(updateStockDto, {
      where: { id },
      returning: true,
    });
    return updateStpck[1][0];
  }

  async remove(id: number) {
    const stock = await this.stockModel.findByPk(id);
    if (!stock) {
      return "Bunday stock mavjud emas";
    }
    await this.stockModel.destroy({where:{id}})
    return "Malumot ochrildi "
  }
}
