import { writeFile, mkdir } from 'fs/promises'
import { join, extname } from 'path'
import { NextResponse } from 'next/server'

const imageExts = ['.png', '.jpg', '.jpeg', '.gif', '.webp']

export async function POST(request) {
  try {
    const formData = await request.formData()
    const files = formData.getAll('files')

    if (!files || files.length === 0) {
      return NextResponse.json({ error: '未选择文件' }, { status: 400 })
    }

    const dirPath = join(process.cwd(), 'public', 'about', 'images')
    await mkdir(dirPath, { recursive: true })

    const saved = []
    for (const file of files) {
      if (typeof file === 'string' || !file.name) continue
      const ext = extname(file.name).toLowerCase()
      if (!imageExts.includes(ext)) {
        return NextResponse.json({ error: `仅支持图片文件：${file.name}` }, { status: 400 })
      }
      const filename = `${Date.now()}-${file.name}`
      const buffer = Buffer.from(await file.arrayBuffer())
      await writeFile(join(dirPath, filename), buffer)
      saved.push({ filename, url: `/about/images/${filename}` })
    }

    return NextResponse.json({ success: true, saved })
  } catch {
    return NextResponse.json({ error: '上传失败' }, { status: 500 })
  }
}
