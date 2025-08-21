import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from './entities/tenant.entity';


@Injectable()
export class TenantsService {
  constructor(
    @InjectRepository(Tenant)
    private tenantsRepository: Repository<Tenant>,
  ) {}

  async create(name: string) {
    const tenant = this.tenantsRepository.create({ name });
    return this.tenantsRepository.save(tenant);
  }

  async findAll() {
    return this.tenantsRepository.find();
  }

  async findOne(id: number) {
    return this.tenantsRepository.findOne({ where: { id } });
  }
}
