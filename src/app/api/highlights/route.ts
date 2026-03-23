import { NextResponse } from "next/server";
import dbConnection from "@/src/lib/dbConnect";
import Highlight from "@/src/models/Highlight";
import { title } from "process";
export async function GET() {
  try {
    await dbConnection();

    const data = await Highlight.find();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({
      message: "Error fetching Highlihts ",
      
    },{status:500})
  }

  
}



export async function POST(req:Request) {
  try {
    const body = await req.json()

    if (body.secret !== process.env.ADMIN_KEY) {
      return NextResponse.json({
        message:"Unauthorized Access"
      },{status:401})
    }

    await dbConnection()

    const newHighlight = await Highlight.create({
      title: body.title,
      desc:body.desc,
    })

    return NextResponse.json(newHighlight)
    
  } catch (error) {
    return NextResponse.json(
      { message: "Error adding highlight" },
      { status: 500 },
    );
  }
}