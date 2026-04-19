import { NextRequest, NextResponse } from 'next/server';

let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: 'https://api.deepseek.com/v1',
      });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { inputs } = await req.json();
    const client = inputs?.client || '';
    const services = inputs?.services || '';
    const amount = inputs?.amount || '';
    const invoiceDate = inputs?.invoiceDate || '';
    const invoiceNumber = inputs?.invoiceNumber || '';
    const notes = inputs?.notes || '';

    const prompt = `You are a professional billing and invoicing specialist. Generate a complete, professional invoice and billing description based on:

Client Name: ${client}
Services Rendered: ${services}
Total Amount: $${amount}
Invoice Date: ${invoiceDate}
Invoice Number: ${invoiceNumber}
Additional Notes: ${notes || 'None'}

Provide:
1. A complete, professional invoice in text/markdown format including:
   - Professional header with invoice number and date
   - Client billing details
   - Itemized list of services with descriptions and amounts
   - Subtotal, tax calculation (if applicable), and total due
   - Payment terms and accepted methods
   - Notes/terms section
2. Professional service descriptions for each line item
3. Follow-up reminder language if payment is overdue

Make it look professional and business-ready. Use markdown formatting.`;

    const clientObj = await getClient();
    const completion = await clientObj.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
