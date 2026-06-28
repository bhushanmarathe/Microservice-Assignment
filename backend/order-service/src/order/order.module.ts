import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';

import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { ProductClient } from '../clients/product.client';

@Module({
  imports: [HttpModule],
  controllers: [OrderController],
  providers: [OrderService, ProductClient],
})
export class OrderModule {}
