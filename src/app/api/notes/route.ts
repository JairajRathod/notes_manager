// app/api/notes/route.ts
import { connectDB } from "@/lib/db";
import { NoteModel } from "@/modules/note/note.model";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

// CREATE NOTE
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { title, content, userId } = body;

    if (!title || !userId) {
      return NextResponse.json(
        { message: "Title and userId are required" },
        { status: 400 },
      );
    }

    const note = await NoteModel.create({
      title,
      content,
      user: userId,
    });

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create note", error },
      { status: 500 },
    );
  }
}

// GET NOTES (with filters)
// http://localhost/notes/filter="deleted/archived/active"
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const userId = searchParams.get("userId");
    const type = searchParams.get("type") || "active";
    const search = searchParams.get("search") || "";
    const page = Math.max(Number(searchParams.get("page") || 1), 1);
    const limit = 20;

    if (!userId) {
      return NextResponse.json(
        { message: "userId is required" },
        { status: 400 },
      );
    }

    // Base filter
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filter: any = {
      user: new Types.ObjectId(userId),
    };

    // 🔹 Type filter
    switch (type) {
      case "active":
        filter.isDeleted = false;
        filter.isArchived = false;
        break;

      case "archived":
        filter.isDeleted = false;
        filter.isArchived = true;
        break;

      case "deleted":
        filter.isDeleted = true;
        break;

      default:
        return NextResponse.json(
          { message: "Invalid filter type" },
          { status: 400 },
        );
    }

    // 🔹 Search filter (text index)
    if (search) {
      filter.$text = { $search: search };
    }

    // 🔹 Query execution
    const [notes, total] = await Promise.all([
      NoteModel.find(filter)
        .sort(
          search
            ? { score: { $meta: "textScore" } } // relevance sort
            : { updatedAt: -1 },
        )
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      NoteModel.countDocuments(filter),
    ]);

    return NextResponse.json({
      data: notes,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch notes", error },
      { status: 500 },
    );
  }
}
