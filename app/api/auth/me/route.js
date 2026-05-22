// GET /api/auth/me
export async function GET(request) {
  try {
    // Get current user info
    return Response.json({ message: 'Current user endpoint' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
