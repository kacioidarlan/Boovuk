import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppShell } from '@/components/layout/AppShell'
import { BookListPage } from '@/pages/BookListPage'
import { BookDetailPage } from '@/pages/BookDetailPage'
import { BookFormPage } from '@/pages/BookFormPage'
import { IsbnInputPage } from '@/pages/IsbnInputPage'

// Lazy load do scanner — ZXing é grande (~600KB), carregado apenas quando necessário
const BarcodeScanPage = lazy(() =>
  import('@/pages/BarcodeScanPage').then(m => ({ default: m.BarcodeScanPage })),
)

function ScannerFallback() {
  return (
    <div className="flex items-center justify-center aspect-[3/4]">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <BookListPage /> },
      { path: '/livros/:id', element: <BookDetailPage /> },
      { path: '/livros/:id/editar', element: <BookFormPage mode="edit" /> },
      { path: '/livros/novo', element: <BookFormPage mode="create" /> },
      {
        path: '/scanner',
        element: (
          <Suspense fallback={<ScannerFallback />}>
            <BarcodeScanPage />
          </Suspense>
        ),
      },
      { path: '/isbn', element: <IsbnInputPage /> },
    ],
  },
])

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid #334155' },
        }}
      />
    </>
  )
}
