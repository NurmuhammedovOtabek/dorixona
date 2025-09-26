import { IsEmail, IsInt, IsPhoneNumber, IsString, MaxLength, Min, MinLength } from "class-validator";

export class CreatePharmaciDto {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string;

  @IsString()
  address: string;

  @IsString()
  location: string;

  @IsString()
  @IsPhoneNumber("UZ")
  phone: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsInt()
  @Min(1)
  regionId: number;

  @IsInt()
  @Min(1)
  districtId: number;
}
