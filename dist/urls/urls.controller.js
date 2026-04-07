"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UrlsController = void 0;
const common_1 = require("@nestjs/common");
const urls_service_1 = require("./urls.service");
const create_url_dto_1 = require("./dto/create-url.dto");
const update_url_dto_1 = require("./dto/update-url.dto");
let UrlsController = class UrlsController {
    urlsService;
    constructor(urlsService) {
        this.urlsService = urlsService;
    }
    async createUrl(createUrlDto) {
        const result = await this.urlsService.create(createUrlDto);
        return {
            message: 'Short URL created successfully',
            data: result,
        };
    }
    async redirect(shortCode, res) {
        const originalUrl = await this.urlsService.findOneAndRedirect(shortCode);
        return res.redirect(originalUrl);
    }
    async updateUrl(shortCode, updateUrlDto) {
        const result = await this.urlsService.update(shortCode, updateUrlDto);
        return {
            message: 'Short URL updated successfully',
            data: result,
        };
    }
    async removeUrl(shortCode) {
        await this.urlsService.remove(shortCode);
        return {
            message: 'Short URL deleted successfully',
        };
    }
    async getStats(shortCode) {
        const urlStats = await this.urlsService.getStats(shortCode);
        return {
            message: 'Statistics retrieved successfully',
            data: urlStats,
        };
    }
};
exports.UrlsController = UrlsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_url_dto_1.CreateUrlDto]),
    __metadata("design:returntype", Promise)
], UrlsController.prototype, "createUrl", null);
__decorate([
    (0, common_1.Get)(':shortCode'),
    __param(0, (0, common_1.Param)('shortCode')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], UrlsController.prototype, "redirect", null);
__decorate([
    (0, common_1.Patch)(':shortCode'),
    __param(0, (0, common_1.Param)('shortCode')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_url_dto_1.UpdateUrlDto]),
    __metadata("design:returntype", Promise)
], UrlsController.prototype, "updateUrl", null);
__decorate([
    (0, common_1.Delete)(':shortCode'),
    __param(0, (0, common_1.Param)('shortCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UrlsController.prototype, "removeUrl", null);
__decorate([
    (0, common_1.Get)(':shortCode/stats'),
    __param(0, (0, common_1.Param)('shortCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UrlsController.prototype, "getStats", null);
exports.UrlsController = UrlsController = __decorate([
    (0, common_1.Controller)('urls'),
    __metadata("design:paramtypes", [urls_service_1.UrlsService])
], UrlsController);
//# sourceMappingURL=urls.controller.js.map