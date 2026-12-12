export interface Variant { id:string; title:string; price:{amount:string;currencyCode:string}; availableForSale:boolean; selectedOptions:{name:string;value:string}[] }
export interface Product { id:string; title:string; handle:string; description:string; images:{nodes:{url:string;altText:string|null}[]}; variants:{nodes:Variant[]} }
export const products: Product[] = [
  {
    "id": "gid://shopify/Product/11483032060247",
    "title": "Almendras",
    "handle": "almendras",
    "description": "Almendras para disfrutar a diario. El sabor del campo, en formatos de 400 g y 500 g.",
    "images": {
      "nodes": [
        {
          "url": "/__l5e/assets-v1/41caed84-bac2-45ea-82b7-f956ce6a22c8/almendras-sin-peso.jpg",
          "altText": "Bolsa de almendras VERDELIA sin peso impreso"
        }
      ]
    },
    "variants": {
      "nodes": [
        {
          "id": "gid://shopify/ProductVariant/56226562310487",
          "title": "400 g",
          "availableForSale": true,
          "price": {
            "amount": "4.0",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "400 g"
            }
          ]
        },
        {
          "id": "gid://shopify/ProductVariant/58542758854999",
          "title": "500 g",
          "availableForSale": true,
          "price": {
            "amount": "5.0",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "500 g"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "gid://shopify/Product/11483032191319",
    "title": "Pistachos",
    "handle": "pistachos",
    "description": "Pistachos con cáscara. Un pequeño placer para compartir, disponibles en tres formatos.",
    "images": {
      "nodes": [
        {
          "url": "/__l5e/assets-v1/510d2f30-d48b-4ca8-b778-1966134e97a0/pistachos-sin-peso.jpg",
          "altText": "Bolsa de pistachos VERDELIA sin peso impreso"
        }
      ]
    },
    "variants": {
      "nodes": [
        {
          "id": "gid://shopify/ProductVariant/56226562998615",
          "title": "500 g",
          "availableForSale": true,
          "price": {
            "amount": "8.0",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "500 g"
            }
          ]
        },
        {
          "id": "gid://shopify/ProductVariant/56226563031383",
          "title": "650 g",
          "availableForSale": true,
          "price": {
            "amount": "10.0",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "650 g"
            }
          ]
        },
        {
          "id": "gid://shopify/ProductVariant/56226563064151",
          "title": "1 kg",
          "availableForSale": true,
          "price": {
            "amount": "14.0",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "1 kg"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "gid://shopify/Product/11483032224087",
    "title": "Aceite de oliva",
    "handle": "aceite-de-oliva",
    "description": "Aceite de oliva para acompañar tu cocina de cada día. Disponible en 500 ml, 750 ml y 1 litro.",
    "images": {
      "nodes": [
        {
          "url": "/__l5e/assets-v1/587a021e-ea29-4047-a2ba-2e04481f8a94/aceite-de-oliva-sin-peso.jpg",
          "altText": "Botella de aceite de oliva VERDELIA sin volumen impreso"
        }
      ]
    },
    "variants": {
      "nodes": [
        {
          "id": "gid://shopify/ProductVariant/56226563096919",
          "title": "500 ml",
          "availableForSale": false,
          "price": {
            "amount": "4.5",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "500 ml"
            }
          ]
        },
        {
          "id": "gid://shopify/ProductVariant/56226563129687",
          "title": "750 ml",
          "availableForSale": false,
          "price": {
            "amount": "6.5",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "750 ml"
            }
          ]
        },
        {
          "id": "gid://shopify/ProductVariant/56226563162455",
          "title": "1 litro",
          "availableForSale": false,
          "price": {
            "amount": "7.9",
            "currencyCode": "EUR"
          },
          "selectedOptions": [
            {
              "name": "Formato",
              "value": "1 litro"
            }
          ]
        }
      ]
    }
  }
];
export async function getProducts(){return products;}
export const phoneHref = "tel:+34670391287";
export const phoneLabel = "670 391 287";
export const money=(amount:number|string)=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(Number(amount));
export function shipping(subtotalCents:number,zone:string){return zone==="peninsula"?(subtotalCents>4000?0:395):zone==="baleares"?595:895;}

export function whatsappOrderHref(productTitle:string,variant?:Variant){const selection=variant?` ${variant.title} (${money(variant.price.amount)})`:"";const text=`Hola VERDELIA, me gustaría pedir ${productTitle}${selection}. ¿Podéis confirmar disponibilidad, envío e importe total?`;return `https://wa.me/34670391287?text=${encodeURIComponent(text)}`;}
export const whatsappHref="https://wa.me/34670391287";
