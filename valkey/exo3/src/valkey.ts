import { GlideClient, InfBoundary } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

await valkey.xadd("events", [
  ["type", "product.updated"],
  ["productId", "product:1"],
]);

await valkey.xadd("events", [
  ["type", "product.updated"],
  ["productId", "product:2"],
]);

const result = await valkey.xrange(
  "events",
  { value: "0-0" },
  InfBoundary.PositiveInfinity,
);

for (const fields of Object.values(result ?? {})) {
  console.log(fields.map(([, value]) => value).join(" "));
}

await valkey.close();