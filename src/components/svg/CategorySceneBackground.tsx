import React from 'react';
import { CategoryId } from '../../types/game';
import { ForestCampBackground } from './ForestCampBackground';
import { CafeEveningBackground } from './CafeEveningBackground';
import { SkyscraperApartmentBackground } from './SkyscraperApartmentBackground';
import { NeonLoungeBackground } from './NeonLoungeBackground';

interface CategorySceneBackgroundProps {
  categoryId: CategoryId;
}

export const CategorySceneBackground: React.FC<CategorySceneBackgroundProps> = ({
  categoryId,
}) => {
  switch (categoryId) {
    case 'arkadas_meclisi':
      return <ForestCampBackground />;
    case 'ilk_bulusma':
      return <CafeEveningBackground />;
    case 'ciftler_gecesi':
      return <SkyscraperApartmentBackground />;
    case 'yetiskin_18':
      return <NeonLoungeBackground />;
  }
};
