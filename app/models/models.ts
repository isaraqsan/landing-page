// models/models.ts (atau types.ts)
export interface Company {
    id: number
    name: string
    logo: string
    address: string
    phone: string
    email: string
    about: string
    createdAt: string
    updatedAt: string
}

// items per section
export interface FeatureItem {
    id: number
    title: string
    description?: string
    icon?: string | null
    image?: string | null
    createdAt: string
    companyId: number
}

export interface GalleryItem {
    id: number
    title: string
    image: string
    createdAt: string
    companyId: number
}

export interface TeamItem {
    id: number
    name: string
    position?: string
    photo?: string
    bio?: string
    createdAt: string
    companyId: number
}
export interface BannerItem {
    id: number
    title?: string
    image: string
    order: number
    sectionId: number
}

export interface ProductItem {
    id: number
    name: string
    description: string
    price?: number
    image?: string
    createdAt: string
    companyId: number
}

// per section
export interface LandingPageSection<T = any> {
    name: string
    title: string
    description?: string
    content?: T[]          // untuk features/products/gallery/etc
    banners?: BannerItem[] // untuk section banner/home
    links?: { label: string; href: string }[]
}

// API response sekarang array
export type LandingPageSectionsArray = LandingPageSection<any>[]

// API response
export interface LandingPageResponse {
    success: boolean
    data: LandingPageSectionsArray
}
