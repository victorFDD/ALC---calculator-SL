'use client';

import { cn } from '@/lib/utils';
import { CategoriaEnum } from '@/types/price-tracker';
import {
  Beef,
  Wine,
  Wheat,
  Snowflake,
  Milk,
  Sparkles,
  Apple,
  SprayCan,
  ShoppingBasket,
  Croissant,
  Fish,
  PawPrint,
  Package,
} from 'lucide-react';

interface CategoryFilterProps {
  selected: CategoriaEnum | null;
  onSelect: (categoria: CategoriaEnum | null) => void;
}

const categorias = [
  { value: CategoriaEnum.ACOUGUE, icon: Beef, color: 'text-red-500' },
  { value: CategoriaEnum.BEBIDAS, icon: Wine, color: 'text-purple-500' },
  { value: CategoriaEnum.CEREAIS, icon: Wheat, color: 'text-amber-500' },
  { value: CategoriaEnum.CONGELADOS, icon: Snowflake, color: 'text-blue-400' },
  { value: CategoriaEnum.FRIOS, icon: Milk, color: 'text-sky-500' },
  { value: CategoriaEnum.HIGIENE, icon: Sparkles, color: 'text-pink-500' },
  { value: CategoriaEnum.HORTIFRUTI, icon: Apple, color: 'text-green-500' },
  { value: CategoriaEnum.LIMPEZA, icon: SprayCan, color: 'text-cyan-500' },
  { value: CategoriaEnum.MERCEARIA, icon: ShoppingBasket, color: 'text-orange-500' },
  { value: CategoriaEnum.PADARIA, icon: Croissant, color: 'text-yellow-600' },
  { value: CategoriaEnum.PEIXARIA, icon: Fish, color: 'text-blue-600' },
  { value: CategoriaEnum.PET_SHOP, icon: PawPrint, color: 'text-emerald-500' },
  { value: CategoriaEnum.OUTROS, icon: Package, color: 'text-gray-500' },
];

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-3">
        Filtrar por Categoria
      </h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSelect(null)}
          className={cn(
            'px-3 py-1.5 text-sm rounded-lg transition-colors',
            selected === null
              ? 'bg-emerald-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          )}
        >
          Todas
        </button>
        {categorias.map(({ value, icon: Icon, color }) => (
          <button
            key={value}
            onClick={() => onSelect(value)}
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg transition-colors',
              selected === value
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            <Icon
              className={cn(
                'w-4 h-4',
                selected === value ? 'text-white' : color
              )}
            />
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
