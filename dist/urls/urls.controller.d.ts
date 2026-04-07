import { UrlsService } from './urls.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';
export declare class UrlsController {
    private readonly urlsService;
    constructor(urlsService: UrlsService);
    createUrl(createUrlDto: CreateUrlDto): Promise<{
        message: string;
        data: import("./entities/url.entity").Url;
    }>;
    redirect(shortCode: string, res: any): Promise<any>;
    updateUrl(shortCode: string, updateUrlDto: UpdateUrlDto): Promise<{
        message: string;
        data: import("./entities/url.entity").Url;
    }>;
    removeUrl(shortCode: string): Promise<{
        message: string;
    }>;
    getStats(shortCode: string): Promise<{
        message: string;
        data: import("./entities/url.entity").Url;
    }>;
}
