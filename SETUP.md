# Resume Scanner Setup Guide

## Installation Steps

1. **Install Dependencies**

   First, install all required packages including Next.js, OpenAI, and pdf-parse:

   ```bash
   npm install
   ```

   This will install:
   - `next` - Next.js framework
   - `openai` - OpenAI SDK for GPT-4o
   - `pdf-parse` - PDF text extraction library
   - All other dependencies

2. **Set Up OpenAI API Key**

   Create a `.env.local` file in the root directory:

   ```bash
   cp .env.local.example .env.local
   ```

   Then edit `.env.local` and add your OpenAI API key:

   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

   Get your API key from: https://platform.openai.com/api-keys

3. **Run the Development Server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

4. **Access the Scanner**

   Navigate to: `http://localhost:3000/scanner`

## Features

- ✅ PDF file upload
- ✅ Text extraction from PDF
- ✅ AI-powered resume analysis using GPT-4o
- ✅ Score out of 100
- ✅ 3 improvement suggestions
- ✅ Loading states
- ✅ Error handling
- ✅ Beautiful dark mode UI

## API Route

The API route is located at: `src/app/api/scan-resume/route.ts`

It accepts:
- Method: `POST`
- Body: `FormData` with a `file` field containing the PDF

Returns:
```json
{
  "success": true,
  "score": 85,
  "feedback": [
    "Add more technical skills relevant to the job",
    "Include quantifiable achievements in your experience",
    "Improve the formatting and structure"
  ]
}
```

## Notes

- Maximum file size is configured to 10MB in `next.config.js`
- The API uses GPT-4o model for analysis
- PDF parsing is handled by `pdf-parse` library
- All errors are properly handled and displayed to the user

