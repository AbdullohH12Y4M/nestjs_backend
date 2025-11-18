import { PartialType } from '@nestjs/mapped-types';
import { CreateMenuDto } from './create-menu.dto';
import { Category } from '@prisma/client';
import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class UpdateMenuDto extends PartialType(CreateMenuDto) {
      @IsOptional()
      @IsString()
      name: string;
    
      @IsOptional()
      @IsNumber()
      price: number;
    
      @IsNotEmpty()
      @IsString()
      category: Category;
    
      @IsOptional()
      @IsString()
      description?: string;
    }
    