import { Controller, UploadedFile, Post, UseInterceptors, Param } from '@nestjs/common';
import { FileUploadService } from './file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('files')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}


@Post('uploadImage/:productId')
@UseInterceptors(FileInterceptor('file'))
uploadImage(@UploadedFile() file:Express.Multer.File, @Param('productId') productId:string)  {
  return this.fileUploadService.uploadImage(file, productId)
}
}
