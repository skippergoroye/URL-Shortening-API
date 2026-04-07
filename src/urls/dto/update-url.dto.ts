import { IsUrl, IsOptional } from 'class-validator';

export class UpdateUrlDto {
  @IsUrl({}, { message: 'Please provide a valid URL' })
  @IsOptional()
  originalUrl?: string;
}
