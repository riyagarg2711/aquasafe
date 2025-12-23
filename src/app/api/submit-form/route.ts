// app/api/submit-form/route.ts
export async function POST(request: Request) {
  try {
    // Parse JSON body from incoming request
    const body = await request.json();

    // Forward the data to the external API as a POST request
    const apiRes = await fetch(
      "https://be.dev.jaibharatconst.com/api/inquiry/product",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body), // send the body as JSON
      }
    );

    const data = await apiRes.json();
    return Response.json(data); // return response to client
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || "Internal Server Error" }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}
