import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import crypto from 'crypto';

export interface UploadableImageFile {
  buffer: Buffer;
  mimetype?: string;
  originalname?: string;
  size?: number;
}

@Injectable()
export class CloudinaryService {
  constructor(private readonly configService: ConfigService) {
    cloudinary.config({
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
    });
  }

  private async findExistingResource(
    publicId: string,
  ): Promise<UploadApiResponse | null> {
    try {
      const existing = await cloudinary.api.resource(publicId, {
        resource_type: 'image',
      });
      return existing as UploadApiResponse;
    } catch (error: any) {
      // Cloudinary Admin API returns http_code 404 when the asset does not exist
      if (error?.error?.http_code === 404 || error?.http_code === 404) {
        return null;
      }
      throw new InternalServerErrorException(
        'Failed to check existing image in Cloudinary',
      );
    }
  }

  async uploadImage(
    file: UploadableImageFile,
    folder?: string,
  ): Promise<UploadApiResponse> {
    if (!file || !file.buffer) {
      throw new BadRequestException('No image file buffer provided');
    }

    const targetFolder =
      folder ||
      this.configService.get<string>('CLOUDINARY_FOLDER') ||
      'sitesentry/avatars';

    const contentHash = crypto
      .createHash('sha256')
      .update(file.buffer)
      .digest('hex');
    const publicId = `${targetFolder}/${contentHash}`;

    const existingAsset = await this.findExistingResource(publicId);
    if (existingAsset) {
      return existingAsset;
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: targetFolder,
          public_id: contentHash,
          overwrite: false,
          resource_type: 'image',
        },
        (error, result) => {
          if (error) {
            return reject(
              new InternalServerErrorException(
                'Failed to upload image to Cloudinary',
              ),
            );
          }
          if (!result) {
            return reject(
              new InternalServerErrorException(
                'Empty response from Cloudinary upload',
              ),
            );
          }
          resolve(result);
        },
      );

      uploadStream.end(file.buffer);
    });
  }
}
