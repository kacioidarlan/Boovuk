export interface Livro {
  id?: number
  titulo: string
  autores: string        // separado por ";" — igual ao modelo iOS
  isbn10: string
  isbn13: string
  editora: string
  idioma: string
  descricao: string
  categorias: string     // separado por ";"
  thumbnailUrl: string
  smallThumbnailUrl: string
  fotoBase64?: string    // imagem do usuário em base64
  numeroPaginas: number | null
  rating: number | null
  ratingCount: number | null
  dataCadastro: Date
  dataPublicacao: Date | null
}

export type LivroCreate = Omit<Livro, 'id' | 'dataCadastro'>
export type LivroUpdate = Partial<LivroCreate>
