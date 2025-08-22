import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project } from '../projects/entities/project.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name)
    private projectModel: Model<Project>,
  ) {}

  async create(data: { name: string; description?: string; tenantId: string; ownerId: string }) {
    const project = new this.projectModel(data);
    return project.save();
  }

  async findAllByTenant(tenantId: string) {
    return this.projectModel.find({ tenantId });
  }

  async findOneByTenant(id: string, tenantId: string) {
    return this.projectModel.findOne({ _id: id, tenantId });
  }

  async update(id: string, tenantId: string, data: Partial<Project>) {
    return this.projectModel.findOneAndUpdate({ _id: id, tenantId }, data, { new: true });
  }

  async remove(id: string, tenantId: string) {
    return this.projectModel.findOneAndDelete({ _id: id, tenantId });
  }
}
