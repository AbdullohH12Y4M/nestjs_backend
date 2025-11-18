import {Controller,Get,Post,Body,Patch,Param,Delete, UsePipes,ValidationPipe
} from '@nestjs/common';
import { SiswaService } from './siswa.service';
import { CreateSiswaDto } from './dto/create-siswa.dto';


@Controller('Siswa')
export class SiswaController {
  constructor(private readonly siswaService: SiswaService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  create(@Body() data: CreateSiswaDto) {
    return this.siswaService.create(data);
  }

  @Get()
  findAll() {
    return this.siswaService.findAll();
  }

  @Get(':nisn')
  findOne(@Param('nisn') nisn: string) {
    return this.siswaService.findOne(nisn);
  }

  @Patch(':nisn')
  update(@Param('nisn') nisn: string, @Body() updateData: Partial<CreateSiswaDto>) {
    return this.siswaService.update(nisn, updateData);
  }
  @Delete(':nisn')
  remove(@Param('nisn') nisn: string) {
    return this.siswaService.remove(nisn);
  }
}