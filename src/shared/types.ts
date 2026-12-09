export type User = {
    id:number;
    name:string;
    email:string|null;
    age:number|null;
    is_active:boolean;
}

export const allowedFields = ['name','email','age','is_active'] as const