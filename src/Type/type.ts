import type { FilterMatchMode } from "primereact/api";


export type postsType = {
  id: number | string;
  title: string;
  body: string;
  date?: string;
  originalDate?: string;
  sortDate?: Date;
  commentCount?:number;
};

export type commentsType = {
  postId: number | string;
  id: number | string;
  name: string;
  email: string;
  body: string;
  date?: string;
};


export type userQueryParamsType={
    SkipCount : number,
    MaxResultCount : number,
    Sorting : {
        key:string, 
        order:"desc"|"asc"
    } ,
    status:{name:string,code:string},
   filters:filterParameter

}


export type filterParameter = {
  name: {
    value: string | null;
    matchMode: FilterMatchMode;
  };
  email: {
    value: string | null;
    matchMode: FilterMatchMode;
  };
  phoneNumber: {
    value: string | null;
    matchMode: FilterMatchMode;
  };
};