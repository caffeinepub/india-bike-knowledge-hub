import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NewsItem {
    id: string;
    title: string;
    content: string;
    publishDate: string;
    summary: string;
}
export interface KnowledgeArticle {
    id: string;
    title: string;
    content: string;
    summary: string;
    category: string;
}
export interface Bike {
    id: string;
    featured: boolean;
    bikeType: string;
    mileage: string;
    name: string;
    engineCC: bigint;
    description: string;
    category: string;
    brand: string;
    power: string;
    priceMax: bigint;
    priceMin: bigint;
}
export interface backendInterface {
    getArticleById(id: string): Promise<KnowledgeArticle | null>;
    getArticles(category: string | null): Promise<Array<KnowledgeArticle>>;
    getBikeById(id: string): Promise<Bike | null>;
    getBikes(brand: string | null, category: string | null, minPrice: bigint | null, maxPrice: bigint | null): Promise<Array<Bike>>;
    getBikesByIds(ids: Array<string>): Promise<Array<Bike>>;
    getBrands(): Promise<Array<string>>;
    getFeaturedBikes(): Promise<Array<Bike>>;
    getNews(limit: bigint | null): Promise<Array<NewsItem>>;
    initialize(): Promise<void>;
}
