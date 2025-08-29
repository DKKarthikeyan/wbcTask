export type patchUserPayLoad={
    id:string;
    token:string;

}
export type patchResetPasswordPayLoad={
    id:string;
    password:string;
}


export type patchUserPasswordAction={
    type:string;
    payload: patchResetPasswordPayLoad;
}

export type patchUserTokenAction={
    type:string;
    payload:patchUserPayLoad ;
}