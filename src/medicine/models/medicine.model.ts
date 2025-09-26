import { BelongsTo, BelongsToMany, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript"
import { MedicineType } from "src/medicine-type/models/medicine-type.model"
import { Pharmaci } from "src/pharmacis/models/pharmaci.model"
import { Stock } from "src/stock/models/stock.model"


interface IMedicineCreationAtth{
    name:string
    manufacturer: string
    price:number
    expiry_date: Date
    info: string
    medicine_typeId: number
}

@Table({ tableName: "medicine" })
export class Medicine extends Model<Medicine, IMedicineCreationAtth> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    unique: true,
  })
  declare name: string;

  @Column({
    type: DataType.STRING,
  })
  declare manufacturer: string;

  @Column({
    type: DataType.DECIMAL(8, 2),
    allowNull: false,
  })
  declare price: number;

  @Column({
    type: DataType.DATE,
  })
  declare expiry_date: Date;

  @Column({
    type: DataType.STRING,
  })
  declare info: string;

  @ForeignKey(()=>MedicineType)
  @Column({
    type:DataType.INTEGER,
    allowNull:false
  })
  declare medicine_typeId: number;

    @BelongsTo(()=>MedicineType)
    medicineType:MedicineType 
    
    @BelongsToMany(()=>Pharmaci, ()=>Stock)
    pharmacis:Pharmaci[]
}
