import {getData} from "@/lib/api-helpers";

export default async function TotalPrice() {
    const products = await getData(
        "http://localhost:8000/products",
        "TotalPrice Component",
        {
            cache: "no-store",
        }
    );
    const totalPrice = products.reduce(
        (total: number, product: { price: number }) => total + product.price,
        0
    );

    return <div>💰 Total Price: ${totalPrice}</div>;
}