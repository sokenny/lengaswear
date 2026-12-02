import catalog from 'data/store.json';
import { ConfigType, ProductType } from 'types';

const products = catalog.products as ProductType[];

export const getProductPaths = async (category: string, prdKey: string) => {
    return products
        .filter((product) => product.category === category)
        .map((product) => ({ params: { [prdKey]: product.name.toLocaleLowerCase() } }));
}

export const getProduct = async (name: string): Promise<ProductType | undefined> => {
    return products.find((product) => product.name.toLocaleLowerCase() === name.toLocaleLowerCase());
}

export const getProductCategory = async (category: string) => {
    return products.filter((product) => product.category === category);
}

export const getStoreCatalog = () => ({
    products,
    config: catalog.config as ConfigType,
});
