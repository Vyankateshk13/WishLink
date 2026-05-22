// POST /api/ai/parse
export async function POST(request) {
  try {
    // Parse AI input
    return Response.json({ message: 'AI parse endpoint' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
