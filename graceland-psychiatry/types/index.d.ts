export interface HeaderLinks {
    route: string;
    label: string;
}

export interface ServicesProps{
    icon: string;
    BoxTitle: string;
    boxDesc: string;
    serviceLink: string;
}

export interface PartnerImage{
    image:string;
}
export interface ParamsProps{
    params:{
        id: string
    }
}

export interface URLProps{
    params:{
        id: string
    };
    searchParams: {
        [key: string]: string | undefined
    }
}