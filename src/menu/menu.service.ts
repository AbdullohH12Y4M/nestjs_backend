import { Injectable } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { PrismaService } from 'prisma/prisma.service';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';

@Injectable()
export class MenuService {
  constructor(private prisma: PrismaService,
    private cloudinaryService: CloudinaryService
  ) {}

  async create(menu: CreateMenuDto, fileimage: Express.Multer.File) {
    try {
      const { name, price, category, description } = menu;
      if (!fileimage) {
        return {
          success: false,
          message: 'Image file is required',
          data: null,
        }
      }
      const uploadFile = await this.cloudinaryService.uploadFile(fileimage, 'menu-images');
      const createMenu = await this.prisma.menu.create({
        data: {
          name,
          price: Number(price),
          category,
          description,
          fileImage: uploadFile?.secure_url || ''
        },
      });
      return {
        success: true,
        message: 'Menu created successfully',
        data: CreateMenuDto,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async findAll() {
    try {
      const menus = await this.prisma.menu.findMany();
      return {
        success: true,
        message: 'Menu data found successfully',
        data: menus,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async findOne(id: number) {
    try {
      const findMenu = await this.prisma.menu.findFirst({
        where: { id },
      });

      if (!findMenu) {
        return {
          success: false,
          message: 'Menu does not exist',
          data: null,
        };
      }

      return {
        success: true,
        message: 'Menu retrieved successfully',
        data: findMenu
      }

    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async update(id: number, updateMenuDto: UpdateMenuDto) {
    try {
      const {name, price, category, description} = updateMenuDto;
      const findMenu = await this.prisma.menu.findFirst({ where: { id: id } });

      if (!findMenu) {
        return {
          success: false,
          message: 'Menu does not exist',
          data: null,
        };
      }
      
      const updatedMenu = await this.prisma.menu.update({
        where: { id: id },
        data: {
          name: name ?? findMenu.name,
          price: Number(price) ?? findMenu.price,
          category: category ?? findMenu.category,
          description: description ?? findMenu.description,
        }
      });
      return {
        success: true,
        message: 'Menu updated successfully',
        data: updatedMenu,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
      }

  async remove(id: number) {
    try {
      const findMenu = await this.prisma.menu.findFirst({ where: { id: id } });
      if (!findMenu) {
        return {
          success: false,
          message: 'Menu does not exist',
          data: null,
        };
      }

      const deletedMenu = await this.prisma.menu.delete({ where: { id: id } });
      return {
        success: true,
        message: 'Menu removed successfully',
        data: deletedMenu,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }
}

