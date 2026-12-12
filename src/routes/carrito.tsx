import {createFileRoute,redirect} from '@tanstack/react-router';
export const Route=createFileRoute('/carrito')({beforeLoad:()=>{throw redirect({to:'/contacto',statusCode:301});}});
