import { create } from 'zustand'

interface BookStore {
  searchQuery: string
  isAddSheetOpen: boolean
  setSearchQuery: (q: string) => void
  setAddSheetOpen: (open: boolean) => void
}

export const useBookStore = create<BookStore>(set => ({
  searchQuery: '',
  isAddSheetOpen: false,
  setSearchQuery: q => set({ searchQuery: q }),
  setAddSheetOpen: open => set({ isAddSheetOpen: open }),
}))
