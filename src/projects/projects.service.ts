import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../projects/entities/project.entity';
import { Tenant } from '../tenant/entities/tenant.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectsRepository: Repository<Project>,
  ) {}

  async create(data: { name: string; description?: string; tenantId: number; ownerId: number }) {
    const project = this.projectsRepository.create({
      name: data.name,
      description: data.description,
      tenant: { id: data.tenantId } as Tenant,
      owner: { id: data.ownerId } as User,
    });
    return this.projectsRepository.save(project);
  }

  async findAllByTenant(tenantId: number) {
    return this.projectsRepository.find({ where: { tenant: { id: tenantId } }, relations: ['tenant', 'owner'] });
  }

  async findOneByTenant(id: number, tenantId: number) {
    return this.projectsRepository.findOne({ where: { id, tenant: { id: tenantId } }, relations: ['tenant', 'owner'] });
  }

  async update(id: number, tenantId: number, data: Partial<Project>) {
    const project = await this.findOneByTenant(id, tenantId);
    if (!project) return null;
    Object.assign(project, data);
    return this.projectsRepository.save(project);
  }

  async remove(id: number, tenantId: number) {
    const project = await this.findOneByTenant(id, tenantId);
    if (!project) return null;
    await this.projectsRepository.remove(project);
    return true;
  }
}
