import { IsDate, IsInt, IsString, MaxLength, Min } from "class-validator";

export class CreateMedicineDto {
  @IsString()
  @Min(2)
  @MaxLength(50)
  name: string;

  @IsString()
  manufacturer: string;

  @IsInt()
  @Min(1)
  price: number;

  @IsDate()
  expiry_date: Date;

  @IsString()
  info: string;

  @IsInt()
  @Min(1)
  medicine_typeId: number;
}
