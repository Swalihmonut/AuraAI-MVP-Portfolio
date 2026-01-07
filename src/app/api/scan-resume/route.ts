import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
// @ts-ignore - pdf-parse doesn't have proper TypeScript definitions
import pdfParse from 'pdf-parse'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    // Validate OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      )
    }

    // Get the form data
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      )
    }

    // Check if file is PDF
    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'File must be a PDF' },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Extract text from PDF
    const pdfData = await pdfParse(buffer)
    const resumeText = pdfData.text

    if (!resumeText || resumeText.trim().length === 0) {
      return NextResponse.json(
        { error: 'Could not extract text from PDF' },
        { status: 400 }
      )
    }

    // Send to OpenAI GPT-4o
    const prompt = `Review this resume. Give a score out of 100, list 3 strengths, and list 3 improvements.

Resume Text:
${resumeText}

Please respond in the following JSON format:
{
  "score": <number out of 100>,
  "strengths": [
    "<strength 1>",
    "<strength 2>",
    "<strength 3>"
  ],
  "improvements": [
    "<improvement 1>",
    "<improvement 2>",
    "<improvement 3>"
  ]
}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a resume analysis expert. Analyze resumes and provide constructive feedback in JSON format.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    })

    const responseContent = completion.choices[0]?.message?.content

    if (!responseContent) {
      return NextResponse.json(
        { error: 'Failed to get response from AI' },
        { status: 500 }
      )
    }

    // Parse the JSON response
    const result = JSON.parse(responseContent)

    // Validate the response structure
    if (
      typeof result.score !== 'number' ||
      !Array.isArray(result.strengths) ||
      !Array.isArray(result.improvements)
    ) {
      return NextResponse.json(
        { error: 'Invalid response format from AI' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      score: result.score,
      strengths: result.strengths,
      improvements: result.improvements,
    })
  } catch (error) {
    console.error('Error scanning resume:', error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to scan resume',
      },
      { status: 500 }
    )
  }
}
