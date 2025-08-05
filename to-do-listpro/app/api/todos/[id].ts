import clientPromise from "@/app/db/mongo";
import { NextApiRequest, NextApiResponse } from "next";
export async function DELETE(req: NextApiRequest, res: NextApiResponse) {
  const client = await clientPromise;
  const db = client.db("Tododb");
  const collection = db.collection("todos");
  const { id } = req.query;

  await collection.deleteOne({ id });
  return res.status(200).json({ message: "Deleted" });
}
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const client = await clientPromise;
  const db = client.db("Tododb");
  const collection = db.collection("todos");

  const { id } = req.query;

  if (req.method === "PUT") {
    const { task, completed } = req.body;

    const updated = await collection.findOneAndUpdate(
      { id },
      { $set: { task, completed } },
      { returnDocument: "after" }
    );

    if (!updated) {
      return res.status(404).json({ message: "Todo not found" });
    }

    return res.status(200).json(updated.value);
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
