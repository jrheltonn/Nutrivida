import { Injectable } from '@nestjs/common';

export interface CRUDInterface <T, CreateDto = Partial<T>, UpdateDto = Partial<T>>{
    create(data: CreateDto): Promise<{}[]> | Promise<string>;
    read(id: string | CreateDto): Promise<{}[]>;
    update(data: UpdateDto): Promise<T> | Promise<{}[]>;
    delete(id: string): Promise<void>;
}