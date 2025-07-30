// app/api/submit-form/route.js
export async function GET() {
  try {
    const apiRes = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      // body: JSON.stringify(body),
    });
    console.log(apiRes, "apiRes");
    const data = await apiRes.json();
    return Response.json(data);
  } catch (error) {
    console.log(error)
    return new Response(JSON.stringify({ error: "Something went wrong" }), {
      status: 500,
    });
  }
}
