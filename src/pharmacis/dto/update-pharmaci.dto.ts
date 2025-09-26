import { PartialType } from '@nestjs/mapped-types';
import { CreatePharmaciDto } from './create-pharmaci.dto';

export class UpdatePharmaciDto extends PartialType(CreatePharmaciDto) {}
