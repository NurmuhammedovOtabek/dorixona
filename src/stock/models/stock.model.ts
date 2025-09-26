import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript"
import { Medicine } from "src/medicine/models/medicine.model";
import { Pharmaci } from "src/pharmacis/models/pharmaci.model";


interface IStockCreationAttr{
    pharmacyId: number
    medicineId: number
    quantity: number
}

@Table({ tableName: "stock" })
export class Stock extends Model<Stock, IStockCreationAttr> {

  @ForeignKey(() => Pharmaci)
  @Column({
    type: DataType.INTEGER,
  })
  declare pharmacyId: number;

  @ForeignKey(() => Medicine)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare medicineId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quantity: number;

  @BelongsTo(()=>Medicine)
  medicines:Medicine

  @BelongsTo(()=>Pharmaci)
  pharmacis:Pharmaci
}
