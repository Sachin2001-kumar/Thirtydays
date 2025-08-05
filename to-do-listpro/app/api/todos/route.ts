import clientPromise from "@/app/db/mongo";
import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function GET(res: NextApiResponse) {
  try {
    const client = await clientPromise;
    const db = client.db("Tododb");
    const collection = db.collection("todos");

    const data = await collection.find({}).toArray();

    return res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching todos:", error);
    return res.status(500).json({ message: "Cannot get todos" });
  }
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const task = req.body;
  const client = await clientPromise;
  const db = client.db("Tododb");
  const collection = db.collection("todos");
  const newTodo = {
    id: uuidv4(),
    task,
    completed: false,
  };
  await collection.insertOne({ newTodo });
  return res.status(200).json(newTodo);
}
