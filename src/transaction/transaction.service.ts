import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Injectable()
export class TransactionService {
  constructor(private prisma: PrismaService) {}

  async create(createTransactionDto: CreateTransactionDto, userId?: number) {
    try {
      const { paymentMethod, orderName, detail } = createTransactionDto;

      // ambil semua menu berdasarkan ID yang dikirim
      const arrMenuId = detail.map(it => it.menuId);
      const selectedMenu = await this.prisma.menu.findMany({
        where: { id: { in: arrMenuId } },
      });

      // buat detail transaksi dan hitung total harga
      const detailData: {
        quantity: number;
        purchasePrice: number;
        menuId: number;
      }[] = [];

      const total: number = detail.reduce((total, menu) => {
        const { menuId, quantity } = menu;
        const findMenu = selectedMenu.find((it) => it.id === menuId);
        detailData.push({
          quantity,
          menuId,
          purchasePrice: findMenu?.price || 0,
        });
        if (findMenu) return total + quantity * findMenu.price;
        return 0;
      }, 0);

      // simpan transaksi ke database
      const createTransaction = await this.prisma.transaction.create({
        data: {
          paymentMethod, // enum: QRIS, CASH, TRANSFER
          orderName,
          total,
          userId,
          details: { createMany: { data: detailData } },
        },
      });
      return {
        success: true,
        message: 'menu created successfully',
        data: createTransaction,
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
      return this.prisma.transaction.findMany({
        include: {
          details: {
            include: {
              menu: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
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
      return this.prisma.transaction.findUnique({
        where: { id },
        include: {
          details: {
            include: {
              menu: true,
            },
          },
        },
      });
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }
}
