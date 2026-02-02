import { StaticImageData } from "next/image";

export interface ProductInterface{
    id:string;
    image:StaticImageData;
    price:number;
    name:string;
    description:string;
    category: string;
}