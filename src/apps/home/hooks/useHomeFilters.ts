import { useState } from 'react';

export const useHomeFilters = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('0');

  return {
    searchText,
    setSearchText,
    selectedCategory,
    setSelectedCategory,
  };
};
