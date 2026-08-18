import { Outlet } from 'react-router-dom'
import { AppTopBar, AppBottomTabs, AppSidebar } from '../components/AppShellNav'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AppTopBar />
      <div className="container-max flex">
        <AppSidebar />
        <main className="flex-1 min-w-0 px-4 md:px-8 py-6 pb-28 md:pb-10">
          <Outlet />
        </main>
      </div>
      <AppBottomTabs />
    </div>
  )
}
