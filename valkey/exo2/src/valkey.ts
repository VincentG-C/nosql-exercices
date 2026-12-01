import { GlideClient } from "@valkey/valkey-glide";

const subscriber = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

await subscriber.subscribe(["notifications"], 5000);

const publisher = await GlideClient.createClient({ addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }] });

await publisher.publish("hello", "notifications");

const message = await subscriber.getPubSubMessage();

console.log(message.channel);
console.log(message.message);

await subscriber.close();
await publisher.close();
