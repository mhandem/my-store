
export async function GET() {
  return Response.json([
    { id: 1, title: 'Sample Product', price: 19.99, image: 'https://via.placeholder.com/300' }
  ])
}
