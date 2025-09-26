import { IsInt, IsString, MaxLength, MinLength } from "class-validator";

export class CreateDistricDto {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string;

  @IsInt()
  regionId: number;
}
