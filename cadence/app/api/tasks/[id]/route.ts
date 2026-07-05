import { tasks } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  return Response.json(task);
}
