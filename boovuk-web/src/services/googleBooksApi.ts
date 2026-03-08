// Tradução direta de WebServices/BookSearch.m
import type { LivroCreate } from '@/types/livro'
import { fetchAsBase64 } from './imageService'

const BASE_URL = 'https://www.googleapis.com/books/v1/volumes'

// Espelha validateISBN: de BookSearch.m
function validateIsbn(isbn: string): void {
  if (!/^\d+$/.test(isbn)) {
    throw new Error('O ISBN informado é inválido.')
  }
  if (isbn.length !== 10 && isbn.length !== 13) {
    throw new Error('O ISBN informado é inválido.')
  }
}

interface GoogleBooksVolume {
  volumeInfo: {
    title?: string
    authors?: string[]
    publisher?: string
    publishedDate?: string
    description?: string
    pageCount?: number
    categories?: string[]
    averageRating?: number
    ratingsCount?: number
    language?: string
    industryIdentifiers?: Array<{ type: string; identifier: string }>
    imageLinks?: { thumbnail?: string; smallThumbnail?: string }
  }
}

interface GoogleBooksResponse {
  totalItems: number
  items?: GoogleBooksVolume[]
}

// Espelha searchByISBN:context:success:fail: de BookSearch.m
export async function searchByIsbn(isbn: string): Promise<LivroCreate> {
  validateIsbn(isbn)

  const NETWORK_ERROR =
    'Falha ao conectar no servidor para pesquisar o ISBN, favor verificar se você tem acesso a internet.'

  let res: Response
  try {
    res = await fetch(`${BASE_URL}?q=isbn:${isbn}`)
  } catch {
    throw new Error(NETWORK_ERROR)
  }

  if (!res.ok) {
    throw new Error(NETWORK_ERROR)
  }

  const data: GoogleBooksResponse = await res.json()

  if (!data.totalItems || !data.items?.length) {
    throw new Error('ISBN não encontrado.')
  }

  return parseVolume(data.items[0])
}

// Espelha parseResponse: de BookSearch.m
async function parseVolume(item: GoogleBooksVolume): Promise<LivroCreate> {
  const info = item.volumeInfo
  const ids = info.industryIdentifiers ?? []

  const isbn10 = ids.find(i => i.type === 'ISBN_10')?.identifier ?? ''
  const isbn13 = ids.find(i => i.type === 'ISBN_13')?.identifier ?? ''

  // Espelha componentsJoinedByString:@";"
  const autores = (info.authors ?? []).join(';')
  const categorias = (info.categories ?? []).join(';')

  let thumbnailUrl = info.imageLinks?.thumbnail ?? ''
  let smallThumbnailUrl = info.imageLinks?.smallThumbnail ?? ''
  let fotoBase64: string | undefined

  // Força HTTPS e baixa thumbnail como base64
  if (thumbnailUrl) {
    thumbnailUrl = thumbnailUrl.replace(/^http:\/\//i, 'https://')
    smallThumbnailUrl = smallThumbnailUrl.replace(/^http:\/\//i, 'https://')
    try {
      fotoBase64 = await fetchAsBase64(thumbnailUrl)
    } catch {
      // não-fatal: capa continua disponível via URL
    }
  }

  return {
    titulo: info.title ?? '',
    autores,
    categorias,
    editora: info.publisher ?? '',
    idioma: info.language ?? '',
    descricao: info.description ?? '',
    numeroPaginas: info.pageCount ?? null,
    rating: info.averageRating ?? null,
    ratingCount: info.ratingsCount ?? null,
    isbn10,
    isbn13,
    thumbnailUrl,
    smallThumbnailUrl,
    fotoBase64,
    dataPublicacao: info.publishedDate ? new Date(info.publishedDate) : null,
  }
}
