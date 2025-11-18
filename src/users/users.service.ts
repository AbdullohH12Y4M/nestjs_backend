import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { BcryptService } from '../bcrypt/bcrypt.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService,
    private bcryptService: BcryptService) { }

  async create(createUserDto: CreateUserDto) {
    try {
      const { name, email, password, role } = createUserDto;
      const user = await this.prisma.user.create({
        data: {
          name,
          email,
          password: await this.bcryptService.hashPassword(password),
          role
        },
      });
      return {
        success: true,
        message: 'User created successfully',
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error creating user: ${error.message}`,
        data: null,
      };
    }
  }


  findbyname(email: string) {
    return this.prisma.user.findFirst({
      where: {
        email: email
      }
    });
  }

  async findAll() {
    try {
      const users = await this.prisma.user.findMany();
      return {
        success: true,
        message: 'Users data found successfully',
        data: users,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error getting users: ${error.message}`,
        data: null,
      };
    }
  }

  async findOne(id: number) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id }
      });
      if (!user) {
        return {
          success: false,
          message: 'User not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'User found successfully',
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error finding user: ${error.message}`,
        data: null,
      };
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const { name, email, password, role } = updateUserDto;
      const findUser = await this.prisma.user.findFirst({
        where: { id },
      })
      if (!findUser)
        return {
          success: true,
          message: 'User updated successfully',
          data: null,
          role
        };

      const updateUser = await this.prisma.user.update({
        where: { id: id },
        data: {
          name: name ?? findUser.name,
          email: email ?? findUser.email,
          password: password ?? findUser.password,
          role: role ?? findUser.role,
        },
      });
      return {
        success: true,
        message: 'New User the Updated',
        data: updateUser,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error when update user: ${error.message}`,
        data: null,
      };
    }
  }

  async remove(id: number) {
    try {
      const user = await this.prisma.user.findFirst({
        where: {
          id: id
        }
      });
      if (!user) {
        return {
          success: false,
          message: 'User deleted successfully',
          data: null,
        };
      };
    } catch (error) {
      return {
        success: false,
        message: `Error deleting user: ${error.message}`,
        data: null
      };
    }
    const deletedUser = await this.prisma.user.delete({
      where: {
        id: id
      }
    });
    return {
      success: true,
      message: 'User deleted successfully',
      data: deletedUser,
    }
  } catch(error) {
    return {
      success: false,
      message: `Error deleting user: ${error.message}`,
      data: null,
    };
  }
}