import { BelongsTo, BelongsToMany, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript"
import { Distric } from "src/distric/models/distric.model"
import { Medicine } from "src/medicine/models/medicine.model"
import { Region } from "src/region/models/region.models"
import { Stock } from "src/stock/models/stock.model"


interface IPharmacisCreationAttr{
    name: string
    address:string
    location: string
    phone:string
    email:string
    regionId: number
    districtId: number
}

@Table({ tableName: "pharmaci" })
export class Pharmaci extends Model<Pharmaci, IPharmacisCreationAttr> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare address: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare location: string;

  @Column({
    type: DataType.STRING(13),
    allowNull: false,
  })
  declare phone: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare email: string;

  @ForeignKey(() => Region)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare regionId: number;

  
  @ForeignKey(()=>Distric)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
    })
    declare districtId: number;
    
  @BelongsTo(() => Region)
  regions: Region;
    
  @BelongsTo(()=>Distric)
  districs:Distric

  @BelongsToMany(()=>Medicine, ()=>Stock)
  medicine: Medicine[]
}
