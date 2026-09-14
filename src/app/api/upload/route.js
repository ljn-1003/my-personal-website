import { writeFile } from 'fs/promises'
import { join } from 'path'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file')

    if (!file) {
      return NextResponse.json({ error: '未选择文件' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const filename = `${Date.now()}-${file.name}`
    const filepath = join(process.cwd(), 'public', 'knowledge', filename)

    await writeFile(filepath, buffer)

    return NextResponse.json({
      success: true,
      filename,
      originalName: file.name,
      url: `/knowledge/${filename}`,
    })
  } catch (error) {
    return NextResponse.json({ error: '上传失败' }, { status: 500 })
  }
}
