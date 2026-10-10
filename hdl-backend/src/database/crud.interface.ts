import { Injectable } from '@nestjs/common';

export interface CRUDInterface <T, CreateDto = Partial<T>, UpdateDto = Partial<T>>{
    create(data: CreateDto): Promise<T>;
    read(id: string | CreateDto): Promise<T>;
    update(id: string, data: UpdateDto): Promise<T>;
    delete(id: string): Promise<void>;
}