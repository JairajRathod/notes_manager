// app/api/notes/[id]/route.ts
import { connectDB } from "@/lib/db";
import { NoteModel } from "@/modules/note/note.model";
import { NextRequest, NextResponse } from "next/server";

// GET SINGLE NOTE
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    await connectDB();

    const note = await NoteModel.findById(params.id);

    if (!note || note.isDeleted) {
      return NextResponse.json({ message: "Note not found" }, { status: 404 });
    }

    return NextResponse.json(note);
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching note", error },
      { status: 500 },
    );
  }
}

// UPDATE NOTE
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    await connectDB();

    const body = await req.json();

    const updatedNote = await NoteModel.findByIdAndUpdate(params.id, body, {
      new: true,
    });

    if (!updatedNote) {
      return NextResponse.json({ message: "Note not found" }, { status: 404 });
    }

    return NextResponse.json(updatedNote);
  } catch (error) {
    return NextResponse.json(
      { message: "Error updating note", error },
      { status: 500 },
    );
  }
}

// SOFT DELETE NOTE
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    await connectDB();

    const note = await NoteModel.findByIdAndUpdate(
      params.id,
      {
        isDeleted: true,
        isArchived: false,
        isPinned: false,
        deletedAt: new Date(),
      },
      { new: true },
    );

    if (!note) {
      return NextResponse.json({ message: "Note not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Note deleted" });
  } catch (error) {
    return NextResponse.json(
      { message: "Error deleting note", error },
      { status: 500 },
    );
  }
}
