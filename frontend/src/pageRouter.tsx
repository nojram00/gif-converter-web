import { type ComponentType } from 'react';
import { createBrowserRouter } from 'react-router';
import MainLayout from './MainLayout';

type PageModule = {
    default: ComponentType
}

export default function usePageRouter() {
    const files = import.meta.glob<PageModule>('./pages/**/*.tsx');

    const paths = Object.entries(files).map(([filePath, importer]) => {
        let path = filePath
            .replace('./pages/', '')
            .replace(/\.tsx$/, '')
            // .replace(/([a-z,0-9])([A-Z])/g, '-$1')
            .replace(/([A-Z])/g, '-$1')
            .toLowerCase();

        path = path.replace(/\[([^\]]+)]/g, ':$1');

        return {
            path: path === 'index' || path === '' ? '/' : `/${path}`,
            lazy: async () => {
                const { default: Component } = await importer();

                if (!Component) {
                     throw new Error(`Missing default export in ${filePath}`);
                }

                return {
                    Component
                };
            }
        }
    });
    console.log(paths);
    const router = createBrowserRouter([
        {
            Component: MainLayout,
            children: paths
        }
    ]);

    return { router };
}