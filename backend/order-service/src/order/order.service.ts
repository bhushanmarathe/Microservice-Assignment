import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { ProductClient } from '../clients/product.client';

import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrderService {
  private readonly logger = new Logger(OrderService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly productClient: ProductClient,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    const product = await this.productClient.getProduct(
      createOrderDto.productId,
    );

    if (createOrderDto.quantity > product.quantity) {
      throw new BadRequestException(
        'Requested quantity exceeds available stock',
      );
    }

    const totalAmount = product.price * createOrderDto.quantity;

    const order = await this.prisma.order.create({
      data: {
        ...createOrderDto,
        totalAmount,
      },
    });

    const remainingQuantity = product.quantity - createOrderDto.quantity;

    await this.productClient.updateQuantity(product.id, remainingQuantity);

    this.logger.log(`Order ${order.id} created successfully.`);

    return order;
  }

  async findAll() {
    const orders = await this.prisma.order.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return Promise.all(
      orders.map(async (order) => {
        try {
          const product = await this.productClient.getProduct(order.productId);

          return {
            ...order,
            product,
          };
        } catch {
          return {
            ...order,
            product: null,
          };
        }
      }),
    );
  }

  async findOne(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto) {
    await this.findOne(id);

    return this.prisma.order.update({
      where: { id },
      data: updateOrderDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.order.delete({
      where: { id },
    });
  }
}
