import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export const runtime = "nodejs"; // allow filesystem access

type JsonAny = any;

function safeParse(raw: string): JsonAny {
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const source = (
      url.searchParams.get("source") || "response1"
    ).toLowerCase();
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
    const limit = Math.max(
      1,
      parseInt(url.searchParams.get("limit") || "10", 10)
    );

    const fileName =
      source === "response2" ? "response2.json" : "response1.json";
    const filePath = path.join(process.cwd(), "public", "data", fileName);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "Dataset not found", filePath },
        { status: 404 }
      );
    }

    const raw = fs.readFileSync(filePath, "utf8");
    const json = safeParse(raw);
    if (!json) {
      return NextResponse.json({ error: "Invalid JSON file" }, { status: 500 });
    }

    let items: any[] = [];
    if (Array.isArray(json.Frequent)) items = json.Frequent;
    else if (Array.isArray(json.frequent)) items = json.frequent;
    else if (Array.isArray(json.items)) items = json.items;
    else if (Array.isArray(json.data)) items = json.data;
    else {
      if (Array.isArray(json)) items = json;
      else items = [];
    }

    const total = items.length;
    const start = (page - 1) * limit;
    const paged = items.slice(start, start + limit);

    return NextResponse.json({
      page,
      limit,
      total,
      data: paged,
    });
  } catch (err) {
    console.error("API /api/data error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
