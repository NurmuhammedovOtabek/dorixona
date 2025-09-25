import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Medicine } from "src/medicine/models/medicine.model";


interface IMedicine_type{
    name: string
}

@Table({tableName: "medicine_type"})
export class MedicineType extends Model<MedicineType, IMedicine_type> {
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

        @HasMany(()=> Medicine)
        medicines:Medicine[]
}
