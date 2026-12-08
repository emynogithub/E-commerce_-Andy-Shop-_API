import { BadRequestException, Controller,Post, UseInterceptors, UploadedFile, UseGuards } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import  {diskStorage} from 'multer'
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';



export const storage = diskStorage({

    destination: './uploads',

    filename: (req, file, cb) =>{

        const uniqueSuffix = randomUUID();

        const ext = extname(file.originalname)

        cb(null, `${uniqueSuffix}${ext}`)
        
    }
})

@UseGuards(JwtAuthGuard)
@Controller('media')
export class MediaController {
    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {

            storage,

            limits: {
                fileSize: 5 * 1024 * 1024
            },

            fileFilter: (req, file, cb) => {

                if (!file.mimetype.match(/\/(jpeg|png|gif|webp)$/)){
                   
                    return cb(
                        new BadRequestException('Only image files are allowed!'),
                        false,
                    );
                }

                cb(null, true)
            }
        })
    )
    uploadFile(@UploadedFile() file: Express.Multer.File){
        if(!file){
            throw new BadRequestException('file is not uploaded')
        }

        const fileUrl1 = `/uploads/${file.filename}`;

        return {url: fileUrl1}

    }
    

}
