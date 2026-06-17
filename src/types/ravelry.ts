// Ravelry Pattern search result types

// User within designer
export interface RavelryUser {
    id: number;
    username: string;
    tiny_photo_url: string;
    small_photo_url: string;
    photo_url: string;
    profile_country_code: string;
}

// Designer of a pattern
export interface RavelryDesigner {
    id: number;
    name: string;
    permalink: string;
    favorites_count: number;
    patterns_count: number;
    knitting_pattern_count: number;
    crochet_pattern_count:number;
    users: RavelryUser[];
}

// Pattern photos
export interface RavelryPhoto {
    id: number;
    square_url: string;
    thumbnail_url: string;
    medium_url: string;
    small_url: string;
    aspect_ratio: number;
    caption: string | null;
    copyright_holder: string | null;
}

// Where pattern is sold or published
export interface RavelryPatternSource {
    id: number;
    name: string;
    url: string;
    permalink: string;
    price: string | null;
    publication_date: string | null;
    publication_year: string | null;
    out_of_print: boolean;
    periodical: boolean;
    shelf_image_path: string | null;
    small_image_url: string |null;
    author: string | null;
    notes: string | null;
}

// A single pattern result
export interface RavelryPattern {
    id: number;
    name: string;
    permalink: string;
    free: boolean;
    first_photo: RavelryPhoto;
    designer: RavelryDesigner;
    pattern_author: RavelryDesigner;
    pattern_sources: RavelryPatternSource[];
    personal_attributes: null;
}

// Pagination
export interface RavelryPaginator {
    page: number;
    page_size: number;
    page_count: number;
    results: number;
    last_page: number;
}

// Full search response
export interface RavelrySearchResponse {
    patterns: RavelryPattern[];
    paginator: RavelryPaginator;
}
