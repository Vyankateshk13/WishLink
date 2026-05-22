// POST /api/upload/cloudinary
export async function POST(request) {
  try {
    // Upload to Cloudinary
    return Response.json({ message: 'Upload endpoint' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
