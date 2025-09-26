import { IsInt, Min } from "class-validator";

export class CreateStockDto {
  @IsInt()
  @Min(1)
  pharmacyId: number;
  @IsInt()
  @Min(1)
  medicineId: number;
  @IsInt()
  @Min(1)
  quantity: number;
}
