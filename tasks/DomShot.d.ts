export type ImageFormat = 'png' | 'jpeg' | 'webp'

export interface DomShotOffet {
    x: number,
    y: number
}

export interface DomShotOptions {
    scale?: number,
    backgroundColor?: string | null,
    quality?: number,
    format?: ImageFormat,
    useCORS?: boolean,
    width?: number,
    height?: number,
    offset?: DomShotOffet,
    onClone?: () => void
}

export interface DomShotAPI {
    capture ( element: HTMLElement, options?: DomShotOptions ): Promise<string>,
    download (
        element: HTMLElement,
        filename: string,
        options?: DomShotOptions
    ): Promise<void>
    getSupportedFormates(): ImageFormat[]
    version: string
}

declare const DomShot: DomShotAPI
export default DomShot