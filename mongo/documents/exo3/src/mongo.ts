import { MongoClient } from "mongodb";

type Product = {
  _id: string;
  stock: {
    quantity: number;
    reserved: number;
    warehouse: string;
  };
};

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection<Product>("products")

const result = await products.updateOne(
  { _id: "product-1" },
  {
    $set: {
      "stock.quantity": 8,
    },
  },
);


console.log(result);

await client.close()