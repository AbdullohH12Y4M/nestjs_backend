import { Injectable } from '@nestjs/common';
import {UploadApiErrorResponse, UploadApiResponse} from 'cloudinary';
import  cloudinary  from 'src/helper/cloudinary.config';

@Injectable()
export class CloudinaryService {
async uploadFile(
    file: Express.Multer.File,
    folder: string,
): Promise<UploadApiResponse | UploadApiErrorResponse> {
    return new Promise((resolve, reject) => {
    const upload_stream = cloudinary.uploader.upload_stream(
        { folder },
        (error, result) => {
        if (error) return reject(error);
        resolve(result!);
        },
    );

    upload_stream.end(file.buffer);
    });
}

async deleteFile(url: string) {
    const slices = url.split('/');
    const filenameWithExt = slices[slices.length - 1];
    const [filename] = filenameWithExt.split('.');
    return cloudinary.uploader.destroy(filename);
}
}
