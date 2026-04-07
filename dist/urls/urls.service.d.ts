import { Repository } from 'typeorm';
import { Url } from './entities/url.entity';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';
export declare class UrlsService {
    private readonly urlRepository;
    constructor(urlRepository: Repository<Url>);
    create(createUrlDto: CreateUrlDto): Promise<Url>;
    findOneAndRedirect(shortCode: string): Promise<string>;
    update(shortCode: string, updateUrlDto: UpdateUrlDto): Promise<Url>;
    remove(shortCode: string): Promise<void>;
    getStats(shortCode: string): Promise<Url>;
}
