import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PharmacisService } from './pharmacis.service';
import { CreatePharmaciDto } from './dto/create-pharmaci.dto';
import { UpdatePharmaciDto } from './dto/update-pharmaci.dto';

@Controller('pharmacis')
export class PharmacisController {
  constructor(private readonly pharmacisService: PharmacisService) {}

  @Post()
  create(@Body() createPharmaciDto: CreatePharmaciDto) {
    return this.pharmacisService.create(createPharmaciDto);
  }

  @Get()
  findAll() {
    return this.pharmacisService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pharmacisService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePharmaciDto: UpdatePharmaciDto) {
    return this.pharmacisService.update(+id, updatePharmaciDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pharmacisService.remove(+id);
  }
}
