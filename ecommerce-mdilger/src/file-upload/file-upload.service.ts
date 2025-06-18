import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/products/entities/product.entity';
import { Repository } from 'typeorm';
import { FileUploadRepository } from './file-upload.repository';

@Injectable()
export class FileUploadService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        private readonly fileUpLoadRepository: FileUploadRepository,
    ) {}
    async uploadImage(file: Express.Multer.File, productId: any){
        const product= await this.productRepository.findOneBy({id: productId});

        if(!product){
            throw new NotFoundException("Producto no encontrado")
        }
        const uploadResponse = await this.fileUpLoadRepository.uploadImage(file);

        await this.productRepository.update(productId, {
            imgUrl: uploadResponse.url,
        })

        const updateProduct = await this.productRepository.findOneBy({
            id: productId,
        });
        return uploadResponse;

    }
}
