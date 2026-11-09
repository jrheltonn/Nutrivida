import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marca uma rota (ou controller inteiro) como pública.
 * Por padrão toda rota exige token e @Roles; 
 */
export const IsPublic = () => SetMetadata(IS_PUBLIC_KEY, true);
