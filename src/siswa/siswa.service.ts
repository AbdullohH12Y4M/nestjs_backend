import { Injectable, NotFoundException } from '@nestjs/common';
import { Siswa } from './siswa.interface';
import { CreateSiswaDto } from './dto/create-siswa.dto';


@Injectable()
export class SiswaService {
  private siswa: Siswa[] = [];

create(data: CreateSiswaDto) {
    this.siswa.push(data);
    return 'Data siswa berhasil ditambahkan';
}
  findAll(): CreateSiswaDto[] {
    return this.siswa;
  }

  findOne(nisn: string) {
    const siswa = this.siswa.find((s) => s.nisn === nisn);
    if (!siswa) throw new NotFoundException('Siswa tidak ditemukan');
    return siswa;
  }

  update(nisn: string, updateData: Partial<CreateSiswaDto>) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) throw new NotFoundException('Siswa tidak ditemukan');
    this.siswa[index] = { ...this.siswa[index], ...updateData };
    return 'Siswa berhasil diupdate';
}

  remove(nisn: string) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) throw new NotFoundException('Siswa tidak ditemukan');
    this.siswa.splice(index, 1);
    return 'Siswa berhasil dihapus';
  }
  
}
