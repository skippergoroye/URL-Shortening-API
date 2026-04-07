import { Controller, Post, Body, Get, Param, Res, Patch, Delete } from '@nestjs/common';
import type { Response } from 'express';
import { UrlsService } from './urls.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';

@Controller('urls')
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}

  @Post()
  async createUrl(@Body() createUrlDto: CreateUrlDto) {
    const result = await this.urlsService.create(createUrlDto);
    return {
      message: 'Short URL created successfully',
      data: result,
    };
  }

  @Get(':shortCode')
  async redirect(@Param('shortCode') shortCode: string, @Res() res: any) {
    const originalUrl = await this.urlsService.findOneAndRedirect(shortCode);
    return res.redirect(originalUrl);
  }

  @Patch(':shortCode')
  async updateUrl(
    @Param('shortCode') shortCode: string,
    @Body() updateUrlDto: UpdateUrlDto,
  ) {
    const result = await this.urlsService.update(shortCode, updateUrlDto);
    return {
      message: 'Short URL updated successfully',
      data: result,
    };
  }

  @Delete(':shortCode')
  async removeUrl(@Param('shortCode') shortCode: string) {
    await this.urlsService.remove(shortCode);
    return {
      message: 'Short URL deleted successfully',
    };
  }

  @Get(':shortCode/stats')
  async getStats(@Param('shortCode') shortCode: string) {
    const urlStats = await this.urlsService.getStats(shortCode);
    return {
      message: 'Statistics retrieved successfully',
      data: urlStats,
    };
  }
}
