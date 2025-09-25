export class CreateMedicineDto {
  name: string;
  manufacturer: string;
  price: number;
  expiry_date: Date;
  info: string;
  medicine_typeId: number;
}
