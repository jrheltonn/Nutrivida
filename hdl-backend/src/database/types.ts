import type { Database as SupabaseDatabase } from './supabase-types.js'
import type { KyselifyDatabase } from 'kysely-supabase'

export type Database = KyselifyDatabase<SupabaseDatabase>

