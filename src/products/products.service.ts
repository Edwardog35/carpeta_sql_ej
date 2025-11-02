import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import ProductDto from './dto/product.dto';
import CreateProductDto from './dto/create-product.dto';
import UpdateProductDto from './dto/update-product.dto';
import { randomUUID } from 'crypto';
import { ProductDao } from './dao/product.dao';

@Injectable()
export class ProductsService {
  constructor(private readonly productDao: ProductDao) {}

  getProducts = (
    category?: string,
    state?: string,
    gender?: string,
    size?: string,
  ): ProductDto[] => {
    try {
      const filters: Record<string, string | undefined> = {
        category,
        state,
        gender,
        size,
      };

      const products = this.productDao
        .getProducts()
        .filter((product) => {
          return Object.entries(filters).every(([key, value]) => {
            if (!value) return true;
            const productValue = String(product[key])?.toLowerCase()?.trim();
            return productValue === value.toLowerCase().trim();
          });
        })
        .sort((a, b) => Number(b.outstanding) - Number(a.outstanding))
        .filter((product) => product.available === true);

      return products;
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el backend.');
    }
  };

  getProductById = (id: string): ProductDto => {
    try {
      const product = this.productDao.getProductById(id);
      if (!product) throw new NotFoundException('Ese producto no existe..');
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  createProduct = (createProductDto: CreateProductDto): ProductDto => {
    try {
      const productExist = this.productDao.getProductByName(
        createProductDto.name,
      );
      if (productExist)
        throw new BadRequestException(
          'Ese producto con ese nombre ya existe..',
        );
      const newProduct = new ProductDto(
        randomUUID(),
        createProductDto.name,
        createProductDto.descripction,
        createProductDto.category,
        createProductDto.size,
        createProductDto.quantity,
        createProductDto.price,
        createProductDto.state,
        createProductDto.gender,
      );
      this.productDao.createProduct(newProduct);
      return newProduct;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  updateProduct = (
    id: string,
    updateProductDto: UpdateProductDto,
  ): ProductDto => {
    try {
      let product = this.getProductById(id);
      const productExist =
        updateProductDto.name &&
        this.productDao.getProductByName(updateProductDto.name) &&
        !this.productDao.getProductById(id);
      if (productExist)
        throw new BadRequestException(
          'Ese producto con ese nombre ya existe..',
        );
      product.name = updateProductDto.name ?? product.name;
      product.descripction =
        updateProductDto.descripction ?? product.descripction;
      product.category = updateProductDto.category ?? product.category;
      product.size = updateProductDto.size ?? product.size;
      product.quantity = updateProductDto.quantity ?? product.quantity;
      product.price = updateProductDto.price ?? product.price;
      product.state = updateProductDto.state ?? product.state;
      product.gender = updateProductDto.gender ?? product.gender;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changeOutstanding = (id: string): ProductDto => {
    try {
      let product = this.getProductById(id);
      product.outstanding = !product.outstanding;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  deleteProduct = (id: string): ProductDto => {
    try {
      const product = this.getProductById(id);
      const productDeleted = this.productDao.deleteProduct(id);
      let allProduct = this.productDao.getProducts();
      allProduct = productDeleted;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changeAvailable = (id: string): ProductDto => {
    try {
      let product = this.getProductById(id);
      product.available = !product.available;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
