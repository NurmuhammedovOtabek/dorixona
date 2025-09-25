import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript"
import { Region } from "src/region/models/region.models";

interface IDictricCreationAtth{
    name: string
    regionId: number
}

@Table({ tableName: "distric" })
export class Distric extends Model<Distric, IDictricCreationAtth> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type:DataType.STRING(50),
    allowNull:false
  })
  declare name: string;

  @ForeignKey(()=>Region)
  @Column({
    type:DataType.INTEGER
  })
  declare regionId: number;

  @BelongsTo(()=>Region)
  regions:Region
}
