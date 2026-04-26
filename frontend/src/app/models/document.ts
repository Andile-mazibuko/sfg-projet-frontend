export interface Document {
    id?: number
    name: string
    description?: string
    file_url: string
    uploaded_at?: Date
}
export interface DocumentResponse {
    id: number;
    fileName: string ;
    status: string ;
    uploadDate: Date;
    userName: string ;
    
}