import { Injectable } from '@nestjs/common';
import ProductDto from '../dto/product.dto';
import { randomUUID } from 'crypto';
import { Category } from '../enums/category.enum';
import { State } from '../enums/state.enum';
import { Gender } from '../enums/gender.emun';
import { Size } from '../enums/size.enum';

@Injectable()
export class ProductDao {
  private products: ProductDto[] = [];

  constructor() {
    this.products.push(
      new ProductDto(
        randomUUID(),
        'chaqueta invierno niño',
        'Chaqueta térmica impermeable para niños, con forro polar interior y capucha desmontable.',
        Category.category1,
        Size.size1,
        4,
        35000,
        State.likeNew,
        Gender.male,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'pantalón jeans niña',
        'Jeans elasticados para niñas, corte slim fit, color azul oscuro.',
        Category.category2,
        Size.size2,
        6,
        22000,
        State.lowUsage,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'zapatillas deportivas unisex',
        'Zapatillas deportivas livianas, con suela antideslizante y ventilación.',
        Category.category3,
        Size.size3,
        10,
        28000,
        State.withOutDetail,
        Gender.unisex,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'polerón niño',
        'Polerón de algodón con cierre frontal y bolsillos, ideal para días fríos de otoño e invierno.',
        Category.category4,
        Size.size4,
        5,
        18000,
        State.likeNew,
        Gender.male,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'vestido niña verano',
        'Vestido de algodón fresco, estampado floral, ideal para niñas en días soleados.',
        Category.category5,
        Size.size5,
        3,
        25000,
        State.lowUsage,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'camisa manga larga niño',
        'Camisa de algodón 100%, color celeste, con botones al frente y bolsillo lateral.',
        Category.category6,
        Size.size6,
        7,
        21000,
        State.withOutDetail,
        Gender.male,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'falda plisada niña',
        'Falda plisada en tela ligera, color rosado pastel, con elástico ajustable en la cintura.',
        Category.category7,
        Size.size7,
        4,
        19000,
        State.likeNew,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'buzo deportivo unisex',
        'Conjunto deportivo de dos piezas (chaqueta + pantalón), material respirable, ideal para actividad física.',
        Category.category8,
        Size.size8,
        8,
        30000,
        State.lowUsage,
        Gender.unisex,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'chaqueta jeans niña',
        'Chaqueta de mezclilla clásica, resistente y con bolsillos frontales, tallas 6 a 10 años.',
        Category.category1,
        Size.size9,
        5,
        27000,
        State.withOutDetail,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'sandalias verano unisex',
        'Sandalias cómodas con ajuste de velcro, suela antideslizante, disponibles en tallas 25 a 30.',
        Category.category9,
        Size.size10,
        12,
        15000,
        State.likeNew,
        Gender.unisex,
      ),
    );
  }

  getProducts = () => {
    return this.products;
  };

  getProductById = (id: string) => {
    return this.products.find((product) => product.id === id);
  };

  getProductByName = (name: string) => {
    return this.products.filter(
      (product) => product.name === name.toLowerCase().trim(),
    );
  };

  createProduct = (data: any) => {
    return this.products.push(data);
  };

  deleteProduct = (id: string) => {
    return this.products.filter((product) => product.id !== id);
  };
}
