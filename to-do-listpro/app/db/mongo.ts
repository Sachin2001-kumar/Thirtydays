import { MongoClient } from "mongodb";

let client;
let uri = "mongodb://admin:querty@mongo:27017";

let clientPromise: Promise<MongoClient>;

declare global {
  var _mongoClientPromise: Promise<MongoClient>;
}

if (!global._mongoClientPromise) {
  client = new MongoClient(uri);
  _mongoClientPromise = client.connect();
}

clientPromise = global._mongoClientPromise;

export default clientPromise;
