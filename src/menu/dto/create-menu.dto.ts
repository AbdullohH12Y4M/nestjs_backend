import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';
import { Category } from '@prisma/client';

export class CreateMenuDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  price: number;

  @IsNotEmpty()
  @IsString()
  category: Category;

  @IsOptional()
  @IsString()
  description: string;
}
