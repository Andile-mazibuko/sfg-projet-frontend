export interface User {
    id?: number
    userName?: string
    fullName?: string
    email: string
    password: string
    role?: 'DEVELOPER' | 'PM' | 'ANALYST' | 'ADMIN'
    created_at?: Date
}
export interface UserLogin {
    email: string
    password: string
    keepLoggedIn: boolean

}
