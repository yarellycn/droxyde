import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  ParseFilePipe,
  MaxFileSizeValidator,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
// import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { diskStorage } from 'multer';
import { extname } from 'path';

// @AllowAnonymous()
@Controller('files')
export class FilesController {
  @Post('upload-image')
  @UseInterceptors(
    FileInterceptor('file', {
      // 1. On définit où et comment stocker
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${uniqueSuffix}${ext}`);
        },
      }),
      // 2. Filtre de sécurité pour le type de fichier (PLUS FIABLE)
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
          return callback(
            new BadRequestException('Format de fichier non supporté'),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  uploadImage(
    @UploadedFile(
      new ParseFilePipe({
        // On ne garde que la validation de taille ici
        validators: [new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 5 })],
      }),
    )
    file: Express.Multer.File,
  ) {
    return {
      message: 'Image sauvegardée localement !',
      filename: file.filename,
      path: file.path,
    };
  }
}
