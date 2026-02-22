import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import ModuleViewer from './components/ModuleViewer'
import Home from './pages/Home'

function App() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="module/:moduleId" element={<ModuleViewer />} />
            </Route>
        </Routes>
    )
}

export default App
