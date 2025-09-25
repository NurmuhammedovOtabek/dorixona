import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Distric } from "src/distric/models/distric.model";


interface IRegionCreationAttr{
    name: string
}


@Table({tableName:"region"})
export class Region extends Model<Region, IRegionCreationAttr>{
    @Column({
        type:DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true
    })
    declare id:number

    @Column({
        type: DataType.STRING(50),
        allowNull: false
    })
    declare name:string

    @HasMany(()=>Distric)
    districs:Distric[]
}
