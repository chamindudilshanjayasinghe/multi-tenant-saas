import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tenant } from './entities/tenant.entity';


@Injectable()
export class TenantsService {
  constructor(
    @InjectModel(Tenant.name)
    private tenantModel: Model<Tenant>,
  ) {}

  async create(name: string) {
    const tenant = new this.tenantModel({ name });
    return tenant.save();
  }

  async findAll() {
    return this.tenantModel.find();
  }

  async findOne(id: string) {
    return this.tenantModel.findById(id);
  }
}
