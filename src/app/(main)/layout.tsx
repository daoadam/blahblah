import { Sidebar } from '@/components/layout/Sidebar';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
            <Sidebar />
            <main style={{
                flex: 1,
                overflowY: 'auto',
                overflowX: 'hidden',
                marginLeft: 'var(--sidebar-width-expanded)',
                padding: 'var(--spacing-8)',
                position: 'relative'
            }}>
                {children}
            </main>
        </div>
    );
}
