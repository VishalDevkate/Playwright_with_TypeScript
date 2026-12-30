interface Product {
  id: number;
  name: string;
  inStock: boolean;
}

const products: Product[] = [
  { id: 1, name: 'Milk', inStock: true },
  { id: 2, name: 'Bread', inStock: false },
  { id: 3, name: 'Apples', inStock: true },
];

// Find a specific item in the API response
for(let item of products)
{
    if(item.name === "Bread")
    {
        console.log(`Bread found in response:
                    `,item);
        break;
    }
    else
    {
        console.log("Bread not found yet");
    }
}

const bread = products.forEach(function (item: Product){
    if(item.name === "Bread")
    {
        console.log(item);
    }
})
