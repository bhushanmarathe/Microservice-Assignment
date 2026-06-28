import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProductClient {
  private readonly logger = new Logger(ProductClient.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private get baseUrl(): string {
    return this.configService.get<string>('PRODUCT_SERVICE_URL')!;
  }

  async getProduct(productId: number) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/products/${productId}`),
      );

      return response.data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch product ${productId}`,
        error instanceof Error ? error.stack : undefined,
      );

      throw new NotFoundException('Product not found');
    }
  }

  async updateQuantity(productId: number, quantity: number) {
    try {
      await firstValueFrom(
        this.httpService.patch(`${this.baseUrl}/products/${productId}`, {
          quantity,
        }),
      );
    } catch (error) {
      this.logger.error(
        `Failed to update quantity for product ${productId}`,
        error instanceof Error ? error.stack : undefined,
      );

      throw error;
    }
  }
}
