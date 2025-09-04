import { Layout } from './components/layout/Layout';
import AppRoutes from './config/routes/routes';

function App() {
    return (
        <>
            <Layout>
                <AppRoutes />
            </Layout>
        </>
    );
}

export default App;
