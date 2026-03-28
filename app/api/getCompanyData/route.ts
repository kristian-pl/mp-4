import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const LOGO_API_KEY = process.env.LOGO_API_KEY;

export async function GET(request:Request): Promise<NextResponse>{
    const {searchParams} = new URL(request.url);
    const company = searchParams.get("company");
    if(!company){
        return NextResponse.json({error: "No company provided"}, {status:400});
    }

    //got this whole part from the logo.dev site since it is fairly different from your example repo
    // it is under the API Keys section
    const res = await fetch(`https://api.logo.dev/search?q=${encodeURIComponent(company)}`, {
        headers: {
            Authorization: `Bearer ${LOGO_API_KEY}`,
        },
    });

    if(res.status !== 200){
        return NextResponse.json({error: "Failed to fetch data"}, {status:500});
    }

    const data = await res.json();

    return NextResponse.json(data);
}