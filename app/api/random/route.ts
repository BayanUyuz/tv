export async function GET() {
  const id = Math.floor(Math.random() * 250) + 1;
  return Response.json({ id });
}
