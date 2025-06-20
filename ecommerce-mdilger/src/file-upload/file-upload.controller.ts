import { Controller, UploadedFile, Post, UseInterceptors, Param, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator } from '@nestjs/common';
import { FileUploadService } from './file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from 'src/roles/roles.enum';

@Controller('files')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}


@Post('uploadImage/:productId')
@Roles(Role.Admin)
@UseInterceptors(FileInterceptor('file'))
uploadImage(@UploadedFile( new ParseFilePipe ({
   validators: [ 
    new MaxFileSizeValidator({maxSize: 200000, message: 'File size to large',}), 
    new FileTypeValidator({ fileType: /(jpg|jpeg|png|webp)$/,
    }),],
  }),
)
file:Express.Multer.File, @Param('productId') productId:string)  {
  return this.fileUploadService.uploadImage(file, productId)
}
}
