import {createFileRoute,redirect} from '@tanstack/react-router';
export const Route=createFileRoute('/cookies')({beforeLoad:()=>{throw redirect({to:'/privacidad',statusCode:301});}});
