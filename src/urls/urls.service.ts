import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Url } from './entities/url.entity';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';
import * as crypto from 'crypto';

@Injectable()
export class UrlsService {
  constructor(
    @InjectRepository(Url)
    private readonly urlRepository: Repository<Url>,
  ) {}

  async create(createUrlDto: CreateUrlDto): Promise<Url> {
    const { originalUrl } = createUrlDto;
    
    const shortCode = crypto.randomBytes(4).toString('base64url').substring(0, 6);

    const newUrl = this.urlRepository.create({
      originalUrl,
      shortCode,
    });

    return await this.urlRepository.save(newUrl);
  }

  async findOneAndRedirect(shortCode: string): Promise<string> {
    const urlEntity = await this.urlRepository.findOne({ where: { shortCode } });
    if (!urlEntity) {
      throw new NotFoundException('Short URL not found');
    }

    urlEntity.clicks++;
    await this.urlRepository.save(urlEntity);

    return urlEntity.originalUrl;
  }

  async update(shortCode: string, updateUrlDto: UpdateUrlDto): Promise<Url> {
    const urlEntity = await this.urlRepository.findOne({ where: { shortCode } });
    if (!urlEntity) {
      throw new NotFoundException('Short URL not found');
    }

    if (updateUrlDto.originalUrl) {
      urlEntity.originalUrl = updateUrlDto.originalUrl;
    }

    return await this.urlRepository.save(urlEntity);
  }

  async remove(shortCode: string): Promise<void> {
    const urlEntity = await this.urlRepository.findOne({ where: { shortCode } });
    if (!urlEntity) {
      throw new NotFoundException('Short URL not found');
    }

    await this.urlRepository.remove(urlEntity);
  }

  async getStats(shortCode: string): Promise<Url> {
    const urlEntity = await this.urlRepository.findOne({ where: { shortCode } });
    if (!urlEntity) {
      throw new NotFoundException('Short URL not found');
    }
    return urlEntity;
  }
}
