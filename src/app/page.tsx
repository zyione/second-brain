import { Sidebar } from '@/components/Sidebar'
import { Header } from '@/components/Header'
import { NoteCapture } from '@/components/NoteCapture'
import { NotesList } from '@/components/NotesList'
import { SearchDialog } from '@/components/SearchDialog'

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden relative">
      <SearchDialog />
      <Sidebar />
      <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 flex flex-col items-center">
          <div className="w-full max-w-3xl mb-12 mt-4">
            <NoteCapture />
          </div>

          <div className="w-full flex-1 flex flex-col items-center">
             <NotesList />
          </div>
        </main>
      </div>
    </div>
  )
}
