export interface JwtPayload {
    id:string;
    email:string;
    jti:string;
    iat?:number;
    exp?:number;
}