
import { RouterProvider } from 'react-router/dom';
import usePageRouter from './pageRouter';

function App() {
  
  const { router } = usePageRouter();
  return <RouterProvider router={router} />
}

export default App
