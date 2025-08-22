import { Controller, Get, Post, Put, Delete, Body, Param, Request, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  async findAll(@Request() req) {
    return this.projectsService.findAllByTenant(req.user.tenantId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req) {
    return this.projectsService.findOneByTenant(id, req.user.tenantId);
  }

  @Post()
  async create(@Body() body: { name: string; description?: string }, @Request() req) {
    return this.projectsService.create({
      name: body.name,
      description: body.description,
      tenantId: req.user.tenantId,
      ownerId: req.user.userId,
    });
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any, @Request() req) {
    return this.projectsService.update(id, req.user.tenantId, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req) {
    return this.projectsService.remove(id, req.user.tenantId);
  }
}
