export type user={
    id:string;
   userType: string;
    name: string;
    userName: string;
    password: string;
    mobileNumber: string;
    email: string;
    address: string;
    
}

export type userAction={
    type:string,
    payload:[]|string|user|object,

}