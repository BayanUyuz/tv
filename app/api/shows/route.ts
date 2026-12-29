type TvMazeShow = {
  id: number;
  name: string;
};

export async function GET() {
  try {
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    if (!res.ok) {
      return Response.json(
        { error: "Konnte Serienliste nicht von TVMaze laden" },
        { status: 502 }
      );
    }

    const shows: TvMazeShow[] = await res.json();
    const first24 = shows.slice(0, 24).map((s) => ({
      id: s.id,
      name: s.name,
    }));

    return Response.json(first24);
  } catch {
    return Response.json(
      { error: "TVMaze-API ist nicht erreichbar" },
      { status: 503 }
    );
  }
}
