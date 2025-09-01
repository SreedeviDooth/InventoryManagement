import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Item } from './entities/item.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { PaginationDto } from '@/shared/dto/pagination.dto';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private itemsRepository: Repository<Item>,
  ) {}

  async create(createItemDto: CreateItemDto, companyId: string): Promise<Item> {
    const item = this.itemsRepository.create({
      ...createItemDto,
      company_id: companyId,
    });
    return this.itemsRepository.save(item);
  }

  async findAll(paginationDto: PaginationDto, companyId: string): Promise<[Item[], number]> {
    const { page = 1, limit = 20, q, sort } = paginationDto;
    const skip = (page - 1) * limit;

    let query = this.itemsRepository
      .createQueryBuilder('item')
      .leftJoinAndSelect('item.category', 'category')
      .where('item.company_id = :companyId', { companyId })
      .andWhere('item.deleted_at IS NULL');

    if (q) {
      query = query.andWhere(
        '(item.name ILIKE :q OR item.sku ILIKE :q OR item.description ILIKE :q)',
        { q: `%${q}%` }
      );
    }

    if (sort) {
      const [field, order] = sort.split(':');
      query = query.orderBy(`item.${field}`, order.toUpperCase() as 'ASC' | 'DESC');
    } else {
      query = query.orderBy('item.created_at', 'DESC');
    }

    query = query.skip(skip).take(limit);

    return query.getManyAndCount();
  }

  async findOne(id: string, companyId: string): Promise<Item> {
    const item = await this.itemsRepository.findOne({
      where: { id, company_id: companyId, deleted_at: null },
      relations: ['category'],
    });

    if (!item) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    return item;
  }

  async update(id: string, updateItemDto: UpdateItemDto, companyId: string): Promise<Item> {
    const item = await this.findOne(id, companyId);
    Object.assign(item, updateItemDto);
    return this.itemsRepository.save(item);
  }

  async remove(id: string, companyId: string): Promise<void> {
    const item = await this.findOne(id, companyId);
    item.deleted_at = new Date();
    await this.itemsRepository.save(item);
  }

  async findBySku(sku: string, companyId: string): Promise<Item | null> {
    return this.itemsRepository.findOne({
      where: { sku, company_id: companyId, deleted_at: null },
    });
  }

  async getCurrentStock(itemId: string, companyId: string): Promise<number> {
    const item = await this.findOne(itemId, companyId);
    return item.currentStock;
  }
}




